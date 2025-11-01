<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Driver;

class DriverSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            ['name' => 'Budi Santoso',  'phone' => '0812-1111-2222', 'license_number' => 'SIM-B1-001'],
            ['name' => 'Agus Prasetyo', 'phone' => '0813-3333-4444', 'license_number' => 'SIM-B1-002'],
            ['name' => 'Yanto Saputra', 'phone' => '0812-5555-6666', 'license_number' => 'SIM-B1-003'],
        ];

        foreach ($rows as $row) {
            Driver::updateOrCreate(
                ['license_number' => $row['license_number']],
                ['name' => $row['name'], 'phone' => $row['phone']]
            );
        }
    }
}
