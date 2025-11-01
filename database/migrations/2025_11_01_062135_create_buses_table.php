<?php
// database/migrations/2025_11_01_000200_create_buses_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('buses', function (Blueprint $table) {
            $table->bigIncrements('id');

            $table->string('code')->unique();          // contoh: BUS-001
            $table->string('name');                    // contoh: Primajaya 01
            $table->string('plate_number')->unique();  // contoh: L 1234 AB
            $table->unsignedInteger('seat_capacity');  // jumlah kursi
            $table->string('description')->nullable(); // opsional

            $table->timestamps();                    // konsisten dg tabel lain yg pakai TZ
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('buses');
    }
};
