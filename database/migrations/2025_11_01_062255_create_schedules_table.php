<?php
// database/migrations/2025_11_01_000300_create_schedules_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('schedules', function (Blueprint $table) {
            $table->id();
            $table->string('route_from');                 // Asal
            $table->string('route_to');                   // Tujuan
            $table->date('depart_date');
            $table->time('depart_time');
            $table->unsignedInteger('seat_capacity');     // total kursi fleksibel per trayek
            $table->decimal('price', 12, 2);
            $table->boolean('is_locked')->default(false); // true jika sudah punya surat jalan / kadaluarsa
            $table->timestamps();

            $table->unique(
                ['route_from', 'route_to', 'depart_date', 'depart_time'],
                'uq_sched_slot'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('schedules');
    }
};
