<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('booking_items', function (Blueprint $table) {
            $table->bigIncrements('id');

            // Referensi ke bookings.id (UUID), tanpa FK fisik
            $table->uuid('booking_id')->index();

            // Kursi & data penumpang
            $table->integer('seat_number');                 // 1..N
            $table->string('passenger_name')->nullable();   // ✅ nullable
            $table->string('passenger_phone')->nullable();  // ✅ nullable

            $table->boolean('checked_in')->default(false);

            // Timestamps (timezone)
            $table->timestamps();

            // Satu kursi hanya sekali per booking
            $table->unique(['booking_id', 'seat_number']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_items');
    }
};
