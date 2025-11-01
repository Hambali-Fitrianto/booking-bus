<?php // app/Services/SeatLocker.php
namespace App\Services;

use App\Models\Schedule;
use Illuminate\Support\Facades\DB;

class SeatLocker {
  /**
   * Cek ketersediaan kursi pada schedule tertentu.
   * @param Schedule $schedule
   * @param array<int> $seatNumbers
   */
  public function seatsAvailable(Schedule $schedule, array $seatNumbers): bool {
    $count = DB::table('booking_items as bi')
      ->join('bookings as b', 'b.id', '=', 'bi.booking_id')
      ->where('b.schedule_id', $schedule->id)
      ->whereIn('bi.seat_number', $seatNumbers)
      ->whereIn('b.status', ['pending','waiting_payment','paid','confirmed'])
      ->count();
    return $count === 0;
  }
}
