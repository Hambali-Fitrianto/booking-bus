<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\{Booking, Schedule};
use Inertia\Inertia;

class AdminDashboardController extends Controller
{
    public function __invoke()
    {
        $todayBookings = Booking::whereDate('created_at', now())->count();
        $waitingPayments = Booking::where('status', 'waiting_payment')->count();
        $confirmed = Booking::where('status', 'confirmed')->count();
        $todayRevenue = Booking::whereDate('created_at', now())
            ->whereIn('status', ['paid','confirmed','checked_in'])
            ->sum('total_amount');
        $upcomingSchedules = Schedule::whereDate('depart_date', '>=', now()->toDateString())
            ->where('is_locked', false)->count();

        $pendingApprovals = Booking::with(['customer.user','schedule'])
            ->where('status','waiting_payment')->latest()->take(8)->get();

        $upcoming = Schedule::whereDate('depart_date','>=', now()->toDateString())
            ->orderBy('depart_date')->orderBy('depart_time')->take(8)->get();

        $recentBookings = Booking::with(['customer.user','schedule'])
            ->latest()->take(8)->get();

        return Inertia::render('Admin/Dashboard', [
            'kpis' => [
                'todayBookings'     => $todayBookings,
                'waitingPayments'   => $waitingPayments,
                'confirmed'         => $confirmed,
                'todayRevenue'      => (float)$todayRevenue,
                'upcomingSchedules' => $upcomingSchedules,
            ],
            'pendingApprovals' => $pendingApprovals,
            'upcoming'         => $upcoming,
            'recentBookings'   => $recentBookings,
        ]);
    }
}
