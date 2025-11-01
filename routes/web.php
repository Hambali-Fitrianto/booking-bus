<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Customer\BookingController;
use App\Http\Controllers\Customer\ProfileController;
use App\Http\Controllers\Admin\ScheduleController;
use App\Http\Controllers\Admin\BusController;
use App\Http\Controllers\Admin\DriverController;
use App\Http\Controllers\Admin\ManifestController;
use App\Http\Controllers\Checker\CheckinController;
use App\Http\Controllers\ReportController;

Route::redirect('/', '/dashboard');

// ======================================================================
// AUTH + EMAIL VERIFIED
// ======================================================================
Route::middleware(['auth', 'verified'])->group(function () {

    // ---------------- DASHBOARD (role-aware) ----------------
    Route::get('/dashboard', function () {
        $user = auth()->user();
        if ($user?->role === 'admin') {
            // Admin diarahkan ke dashboard admin khusus
            return app(AdminDashboardController::class)();
        }
        // Default dashboard (customer/checker)
        return Inertia::render('Dashboard');
    })->name('dashboard');

    // Shortcut opsional untuk /admin
    Route::get('/admin', fn () => redirect()->route('dashboard'))->name('admin.home');

    // ---------------- CUSTOMER (admin juga boleh mengakses) ----------------
    Route::middleware('role:customer,admin')->group(function () {
        // Pesanan saya
        Route::get('/bookings', [BookingController::class, 'index'])
            ->name('bookings.index');

        // Daftar jadwal pemesanan
        Route::get('/schedules', [BookingController::class, 'indexSchedules'])
            ->name('schedules.index');

        // Form pilih kursi dari jadwal tertentu
        Route::get('/bookings/create/{schedule}', [BookingController::class, 'create'])
            ->whereNumber('schedule')
            ->name('bookings.create');

        // Simpan booking
        Route::post('/bookings', [BookingController::class, 'store'])
            ->middleware('throttle:20,1')
            ->name('bookings.store');

        // Konfirmasi + invoice (booking id UUID)
        Route::get('/bookings/{booking}/confirm', [BookingController::class, 'confirm'])
            ->whereUuid('booking')
            ->name('bookings.confirm');

        Route::post('/bookings/{booking}/upload-proof', [BookingController::class, 'uploadProof'])
            ->middleware('throttle:20,1')
            ->whereUuid('booking')
            ->name('bookings.upload-proof');

        Route::get('/bookings/{booking}/invoice', [BookingController::class, 'invoice'])
            ->whereUuid('booking')
            ->name('bookings.invoice');
    });

    // ---------------- PROFIL (semua user) ----------------
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::post('/profile', [ProfileController::class, 'update'])->name('profile.update');

    // ---------------- ADMIN AREA ----------------
    Route::middleware('role:admin')->prefix('admin')->as('admin.')->group(function () {

        // Master Jadwal
        Route::resource('schedules', ScheduleController::class)
            ->except(['show'])
            ->names('schedules');

        // Master Bus & Driver
        Route::resource('buses', BusController::class)
            ->except(['show'])
            ->names('buses');

        Route::resource('drivers', DriverController::class)
            ->except(['show'])
            ->names('drivers');

        // Approve / Reject booking
        Route::post('/bookings/{booking}/approve', [BookingController::class, 'approve'])
            ->whereUuid('booking')
            ->name('bookings.approve');

        Route::post('/bookings/{booking}/reject', [BookingController::class, 'reject'])
            ->whereUuid('booking')
            ->name('bookings.reject');

        // Manifest
        Route::get('/manifest/{schedule}', [ManifestController::class, 'show'])
            ->whereNumber('schedule')
            ->name('manifest.show');

        Route::post('/manifest/{schedule}', [ManifestController::class, 'print'])
            ->whereNumber('schedule')
            ->name('manifest.print');

        // Laporan Booking
        Route::get('/reports/bookings', [ReportController::class, 'bookings'])
            ->name('reports.bookings');
    });

    // ---------------- CHECKER AREA ----------------
    Route::middleware('role:checker,admin')->prefix('checker')->as('checker.')->group(function () {
        Route::get('/', [CheckinController::class, 'index'])->name('index');
        Route::post('/checkin', [CheckinController::class, 'checkin'])
            ->middleware('throttle:40,1')
            ->name('checkin');
    });
});

// ======================================================================
// AUTH ROUTES (Laravel Breeze/Fortify/Jetstream, dsb.)
// ======================================================================
require __DIR__ . '/auth.php';

// ======================================================================
/* FALLBACK 404 (Inertia) */
// ======================================================================
Route::fallback(function () {
    // Inertia page khusus 404 (jika ada)
    if (class_exists(Inertia::class)) {
        return Inertia::render('Errors/NotFound')
            ->toResponse(request())
            ->setStatusCode(404);
    }
    abort(404);
});
