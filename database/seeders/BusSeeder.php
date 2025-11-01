<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Bus;

class BusSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            [
                'code'          => 'BUS-001',
                'name'          => 'Primajaya 01',
                'plate_number'  => 'L 1234 AB',
                'seat_capacity' => 40,
                'description'   => 'Ekonomi AC',
            ],
            [
                'code'          => 'BUS-002',
                'name'          => 'Primajaya 02',
                'plate_number'  => 'L 5678 CD',
                'seat_capacity' => 32,
                'description'   => 'Bisnis AC',
            ],
            [
                'code'          => 'BUS-003',
                'name'          => 'Gunung Harta 01',
                'plate_number'  => 'N 7788 GH',
                'seat_capacity' => 50,
                'description'   => 'Eksekutif',
            ],
        ];

        foreach ($rows as $row) {
            Bus::updateOrCreate(
                ['code' => $row['code']],              // unique key
                [
                    'name'          => $row['name'],
                    'plate_number'  => $row['plate_number'],
                    'seat_capacity' => $row['seat_capacity'],
                    'description'   => $row['description'],
                ],
            );
        }
    }
}
