<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ManifestController extends Controller
{
    /**
     * Tampilkan manifest (daftar penumpang) untuk sebuah jadwal.
     * GET /admin/manifest/{schedule}
     */
    public function show(Schedule $schedule)
    {
        // Ambil booking + item + user untuk jadwal ini
        $bookings = $schedule->bookings()
            ->with(['items', 'customer.user'])
            ->orderBy('created_at')
            ->get();

        // Susun manifest baris per kursi/penumpang
        $manifest = [];
        foreach ($bookings as $b) {
            foreach ($b->items as $it) {
                $manifest[] = [
                    'seat_number'     => $it->seat_number,
                    'passenger_name'  => $it->passenger_name,
                    'passenger_phone' => $it->passenger_phone,
                    'booking_id'      => $b->id,
                    'customer'        => optional($b->customer?->user)->name,
                    'status'          => $b->status,
                    'total_amount'    => $b->total_amount,
                    'created_at'      => $b->created_at,
                ];
            }
        }

        // Urutkan kursi
        usort($manifest, fn($a, $b) => $a['seat_number'] <=> $b['seat_number']);

        return Inertia::render('Admin/Manifest/Show', [
            'schedule' => $schedule,
            'manifest' => $manifest,
        ]);
    }

    /**
     * Export manifest ke CSV (siap cetak/unduh).
     * POST /admin/manifest/{schedule}
     */
    public function print(Request $request, Schedule $schedule)
    {
        $bookings = $schedule->bookings()
            ->with(['items', 'customer.user'])
            ->orderBy('created_at')
            ->get();

        // Build CSV in-memory
        $fh = fopen('php://temp', 'r+');
        // Header
        fputcsv($fh, [
            'Seat',
            'Passenger',
            'Phone',
            'Booking ID',
            'Customer',
            'Status',
            'Total (Rp)',
            'Route',
            'Depart Date',
            'Depart Time',
        ]);

        foreach ($bookings as $b) {
            foreach ($b->items as $it) {
                fputcsv($fh, [
                    $it->seat_number,
                    $it->passenger_name,
                    $it->passenger_phone,
                    $b->id,
                    optional($b->customer?->user)->name,
                    $b->status,
                    (int) $b->total_amount,
                    $schedule->route_from . ' -> ' . $schedule->route_to,
                    $schedule->depart_date instanceof \Illuminate\Support\Carbon
                        ? $schedule->depart_date->format('Y-m-d')
                        : $schedule->depart_date,
                    $schedule->depart_time,
                ]);
            }
        }

        rewind($fh);
        $csv = stream_get_contents($fh);
        fclose($fh);

        $filename = 'manifest-'.$schedule->id.'.csv';

        return response()->streamDownload(
            fn() => print($csv),
            $filename,
            [
                'Content-Type'        => 'text/csv; charset=UTF-8',
                'Content-Disposition' => "attachment; filename=\"{$filename}\"",
            ]
        );
    }
}
