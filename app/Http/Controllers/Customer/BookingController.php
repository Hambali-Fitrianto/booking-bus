<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\{Schedule, Booking, BookingItem, Payment, Customer};
use App\Services\SeatLocker;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class BookingController extends Controller
{
    /** ================= PESANAN SAYA ================= */
    public function index(Request $r)
    {
        $user = $r->user();

        $q = Booking::with(['schedule','items','payment','customer.user'])
            ->whereHas('customer', fn($qq) => $qq->where('user_id', $user->id))
            ->orderByDesc('created_at');

        if ($r->filled('status')) {
            $q->where('status', (string) $r->string('status'));
        }

        return Inertia::render('Bookings/Index', [
            'filters'  => $r->only('status'),
            'bookings' => $q->paginate(10),
            'statuses' => ['waiting_payment','paid','confirmed','checked_in','cancelled'],
        ]);
    }

    /** ================= DAFTAR JADWAL ================= */
    public function indexSchedules(Request $r)
    {
        $q = Schedule::query()
            ->where('is_locked', false)
            ->whereDate('depart_date', '>=', now()->toDateString())
            ->orderBy('depart_date')
            ->orderBy('depart_time');

        if ($r->filled('from')) $q->where('route_from', 'ILIKE', '%'.$r->from.'%');
        if ($r->filled('to'))   $q->where('route_to',   'ILIKE', '%'.$r->to.'%');

        return Inertia::render('Schedules/Index', [
            'filters'   => $r->only('from','to'),
            'schedules' => $q->paginate(10),
        ]);
    }

    /** ================= FORM PILIH KURSI ================= */
    public function create(Schedule $schedule)
    {
        $taken = DB::table('booking_items as bi')
            ->join('bookings as b', 'b.id', '=', 'bi.booking_id')
            ->where('b.schedule_id', $schedule->id)
            ->whereIn('b.status', ['pending','waiting_payment','paid','confirmed'])
            ->pluck('bi.seat_number')
            ->toArray();

        return Inertia::render('Bookings/Create', [
            'schedule'   => $schedule,
            'takenSeats' => $taken,
        ]);
    }

    /** ================= SIMPAN BOOKING ================= */
    public function store(Request $r, SeatLocker $lock)
    {
        // ---- NORMALISASI PAYLOAD ----
        $scheduleId = $r->input('schedule_id');

        $candidates = [
            (array) $r->input('passengers', []),
            (array) $r->input('seats', []),
            (array) $r->input('seat_numbers', []),
            (array) $r->input('seat', []),
            (array) $r->input('selected', []),
        ];

        $seatNumbers = collect($candidates)
            ->flatten(1)
            ->map(function ($row) {
                if (is_array($row) || is_object($row)) {
                    $row = data_get($row, 'seat_number', data_get($row, 'seat'));
                }
                return is_numeric($row) ? (int) $row : null;
            })
            ->filter(fn ($n) => !is_null($n))
            ->unique()
            ->sort()
            ->values();

        if (!$scheduleId || $seatNumbers->isEmpty()) {
            return back()->withErrors(['passengers' => 'Silakan pilih kursi terlebih dahulu.']);
        }

        // ---- VALIDASI INTI ----
        $schedule = Schedule::findOrFail($scheduleId);

        if ($schedule->is_locked || $schedule->isPast()) {
            return back()->withErrors(['schedule' => 'Jadwal tidak tersedia.']);
        }

        if ($seatNumbers->max() > (int) $schedule->seat_capacity) {
            return back()->withErrors(['seat' => 'Nomor kursi melebihi kapasitas.']);
        }

        if (!$lock->seatsAvailable($schedule, $seatNumbers->all())) {
            return back()->withErrors(['seat' => 'Beberapa kursi sudah dipesan.']);
        }

        // ---- CUSTOMER ----
        $user = $r->user();
        $customer = Customer::firstOrCreate(
            ['user_id' => $user->id],
            ['full_name' => $user->name]
        );

        // ---- SIMPAN ----
        $booking = DB::transaction(function () use ($schedule, $customer, $seatNumbers) {
            $booking = Booking::create([
                'id'           => (string) \Ramsey\Uuid\Uuid::uuid4(),
                'schedule_id'  => $schedule->id,
                'customer_id'  => $customer->id,
                'status'       => 'waiting_payment',
                'total_amount' => (int) $schedule->price * $seatNumbers->count(),
            ]);

            foreach ($seatNumbers as $n) {
                BookingItem::create([
                    'booking_id'      => $booking->id,
                    'seat_number'     => (int) $n,
                    'passenger_name'  => 'Penumpang',
                    'passenger_phone' => '',
                ]);
            }

            Payment::create([
                'booking_id' => $booking->id,
                'amount'     => $booking->total_amount,
                'status'     => 'submitted',
            ]);

            return $booking;
        });

        session()->flash('success', 'Booking dibuat. Silakan upload bukti transfer.');

        // ---- PAKSA REDIRECT INERTIA (klik pertama langsung pindah) ----
        if ($r->header('X-Inertia')) {
            return Inertia::location(route('bookings.confirm', $booking->id));
        }

        return redirect()->to(route('bookings.confirm', $booking->id), 303);
    }

    /** ================= KONFIRMASI ================= */
    public function confirm(Booking $booking)
    {
        $this->authorizeBooking($booking);

        return Inertia::render('Bookings/Confirm', [
            'booking' => $booking->load('schedule','items','payment'),
        ]);
    }

    /** ================= UPLOAD BUKTI ================= */
    public function uploadProof(Request $r, Booking $booking)
    {
        $this->authorizeBooking($booking);

        $r->validate(['proof' => 'required|image|max:2048']);

        $path = $r->file('proof')->store('proofs', 'public');

        $booking->update(['payment_proof_path' => $path]);
        optional($booking->payment)->update(['proof_path' => $path, 'status' => 'submitted']);

        return back()->with('success', 'Bukti transfer terunggah. Menunggu verifikasi Admin.');
    }

    /** ================= INVOICE ================= */
    public function invoice(Booking $booking)
    {
        $this->authorizeBooking($booking);

        return Inertia::render('Bookings/Invoice', [
            'booking' => $booking->load('schedule','items','customer.user'),
        ]);
    }

    /** ================= ADMIN ACTIONS ================= */
    public function approve(Booking $booking)
    {
        $booking->update(['status' => 'confirmed', 'paid_at' => now()]);
        optional($booking->payment)->update(['status' => 'approved', 'approved_at' => now()]);
        return back()->with('success', 'Booking dikonfirmasi. Invoice dapat dicetak.');
    }

    public function reject(Booking $booking)
    {
        $booking->update(['status' => 'cancelled']);
        optional($booking->payment)->update(['status' => 'rejected']);
        return back()->with('success', 'Booking ditolak.');
    }

    /** ================= AUTHZ HELPER ================= */
    private function authorizeBooking(Booking $booking)
    {
        $user = auth()->user();
        if (method_exists($user, 'isAdmin') && $user->isAdmin()) return;

        if ($booking->customer?->user_id !== $user->id) {
            abort(403);
        }
    }
}
