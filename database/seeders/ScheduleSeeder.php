<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use App\Models\Schedule;

class ScheduleSeeder extends Seeder
{
    public function run(): void
    {
        $d = fn (int $addDay) => Carbon::now()->addDays($addDay)->toDateString();

        $rows = [
            [
                'route_from'    => 'Surabaya',
                'route_to'      => 'Madura',
                'depart_date'   => $d(1),
                'depart_time'   => '08:00:00',
                'seat_capacity' => 40,
                'price'         => 75000,
                'is_locked'     => false,
            ],
            [
                'route_from'    => 'Surabaya',
                'route_to'      => 'Sidoarjo',
                'depart_date'   => $d(2),
                'depart_time'   => '14:00:00',
                'seat_capacity' => 32,
                'price'         => 50000,
                'is_locked'     => false,
            ],
            [
                'route_from'    => 'Sidoarjo',
                'route_to'      => 'Malang',
                'depart_date'   => $d(3),
                'depart_time'   => '07:30:00',
                'seat_capacity' => 40,
                'price'         => 65000,
                'is_locked'     => false,
            ],
            [
                'route_from'    => 'Surabaya',
                'route_to'      => 'Gresik',
                'depart_date'   => $d(4),
                'depart_time'   => '16:00:00',
                'seat_capacity' => 40,
                'price'         => 35000,
                'is_locked'     => false,
            ],
        ];

        foreach ($rows as $row) {
            // kunci unik sederhana: from+to+date+time
            Schedule::updateOrCreate(
                [
                    'route_from'  => $row['route_from'],
                    'route_to'    => $row['route_to'],
                    'depart_date' => Carbon::parse($row['depart_date'])->toDateString(),
                    'depart_time' => Carbon::createFromTimeString($row['depart_time'])->format('H:i:s'),
                ],
                [
                    'seat_capacity' => $row['seat_capacity'],
                    'price'         => $row['price'],
                    'is_locked'     => $row['is_locked'],
                ],
            );
        }
    }
}
