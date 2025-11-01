<?php
// database/migrations/2025_11_01_000600_create_manifests_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('manifests', function (Blueprint $table) {
            $table->id();

            // TANPA foreign key (relasi di Model)
            $table->unsignedBigInteger('schedule_id')->unique(); // 1 surat jalan per schedule
            $table->unsignedBigInteger('bus_id')->index();
            $table->unsignedBigInteger('driver_id')->index();

            $table->timestamp('printed_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('manifests');
    }
};
