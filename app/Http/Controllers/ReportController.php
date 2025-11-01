<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function bookings(Request $r)
    {
        $q = Booking::with(['customer.user','schedule'])
            ->orderByDesc('created_at');

        if ($r->filled('status')) {
            $q->where('status', $r->status);
        }
        if ($r->filled('from')) {
            $q->whereDate('created_at', '>=', $r->from);
        }
        if ($r->filled('to')) {
            $q->whereDate('created_at', '<=', $r->to);
        }

        // CSV export
        if ($r->boolean('export')) {
            $rows = $q->get();
            $fh = fopen('php://temp','r+');
            fputcsv($fh, ['Waktu','Booking','Customer','Rute','Status','Total']);
            foreach ($rows as $b) {
                fputcsv($fh, [
                    $b->created_at,
                    $b->id,
                    optional($b->customer?->user)->name,
                    $b->schedule?->route_from.' -> '.$b->schedule?->route_to,
                    $b->status,
                    (int) $b->total_amount,
                ]);
            }
            rewind($fh);
            $csv = stream_get_contents($fh);
            fclose($fh);
            $filename = 'report-bookings.csv';
            return response()->streamDownload(fn()=>print($csv), $filename, [
                'Content-Type'=>'text/csv; charset=UTF-8'
            ]);
        }

        return Inertia::render('Admin/Reports/Bookings', [
            'filters'  => $r->only('from','to','status'),
            'bookings' => $q->paginate(15),
            'statuses' => ['pending','waiting_payment','paid','confirmed','checked_in','cancelled','refunded'],
        ]);
    }
}
