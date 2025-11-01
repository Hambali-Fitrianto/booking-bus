<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Customer;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        $admin = User::updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name'              => 'Admin Demo',
                'email_verified_at' => now(),
                'password'          => Hash::make('admin'),
                'role'              => 'admin',
            ],
        );

        // Checker
        $checker = User::updateOrCreate(
            ['email' => 'checker@gmail.com'],
            [
                'name'              => 'Checker Demo',
                'email_verified_at' => now(),
                'password'          => Hash::make('checker'),
                'role'              => 'checker',
            ],
        );

        // Customer
        $customerUser = User::updateOrCreate(
            ['email' => 'customer@gmail.com'],
            [
                'name'              => 'Customer Demo',
                'email_verified_at' => now(),
                'password'          => Hash::make('customer'),
                'role'              => 'customer',
            ],
        );

        // Buat entri customers (jika model & tabelnya ada)
        if (class_exists(Customer::class)) {
            Customer::updateOrCreate(
                ['user_id' => $customerUser->id],
                ['full_name' => $customerUser->name, 'phone' => null, 'address' => null],
            );
        }
    }
}
