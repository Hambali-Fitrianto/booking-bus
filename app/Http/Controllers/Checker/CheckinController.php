<?php

namespace App\Http\Controllers\Checker;

use App\Http\Controllers\Controller;
use App\Models\{Booking, Schedule};
use Illuminate\Http\Request;
use Inertia\Inertia;

class CheckinController extends Controller
{
    /**
     * Halaman Checker
     * - Jadwal berangkat hari ini
     * - Daftar check-in terbaru
     */
    public function index(Request $request)
    {
        // Jadwal hari ini
        $today = now()->format('Y-m-d');
        $schedulesToday = Schedule::whereDate('depart_date', $today)
            ->orderBy('depart_time')
            ->get(['id','route_from','route_to','depart_date','depart_time','seat_capacity','price']);

        // Check-in terbaru (booking status = checked_in)
        $recentCheckins = Booking::with(['customer.user','schedule'])
            ->where('status', 'checked_in')
            ->orderByDesc('updated_at')
            ->take(10)
            ->get(['id','customer_id','schedule_id','status','total_amount','updated_at','created_at']);

        // Hasil check-in terakhir (jika ada dari flash)
        $last = session('checkin_result'); // array ringkas dari store()

        return Inertia::render('Checker/Index', [
            'schedulesToday' => $schedulesToday,
            'recentCheckins' => $recentCheckins,
            'last' => $last,
        ]);
    }

    /**
     * Proses Check-in:
     * - Input: code (ID booking), seat_number (opsional)
     * - Validasi booking + seat (jika diisi)
     * - Update status booking -> checked_in
     * - Kembalikan ringkasan untuk ditampilkan
     */
    public function checkin(Request $request)
    {
        $data = $request->validate([
            'code'        => 'required|string',      // ID booking (UUID string)
            'seat_number' => 'nullable|integer|min:1'
        ]);

        $booking = Booking::with(['items','customer.user','schedule'])->find($data['code']);

        if (!$booking) {
            return back()->withErrors(['code' => 'Kode booking tidak ditemukan.']);
        }

        // Pastikan seat valid bila diisi
        if (!empty($data['seat_number'])) {
            $exists = $booking->items()->where('seat_number', $data['seat_number'])->exists();
            if (!$exists) {
                return back()->withErrors(['seat_number' => 'Nomor kursi tidak cocok dengan booking ini.']);
            }
        }

        // Cek jadwal belum lewat (opsional)
        if (method_exists($booking->schedule, 'isPast') && $booking->schedule->isPast()) {
            return back()->withErrors(['code' => 'Jadwal sudah lewat.']);
        }

        // Ubah status booking ke checked_in
        $booking->status = 'checked_in';
        $booking->save();

        // Ringkas hasil untuk ditampilkan
        $result = [
            'id'          => $booking->id,
            'route'       => ($booking->schedule?->route_from).' → '.($booking->schedule?->route_to),
            'depart_date' => $booking->schedule?->depart_date?->format('Y-m-d'),
            'depart_time' => $booking->schedule?->depart_time,
            'customer'    => $booking->customer?->user?->name,
            'status'      => $booking->status,
            'total'       => (int) $booking->total_amount,
            'seat'        => $data['seat_number'] ?? null,
        ];

        return redirect()
            ->route('checker.index')
            ->with('checkin_result', $result)
            ->with('success', 'Check-in berhasil.');
    }
}
