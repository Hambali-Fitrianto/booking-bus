<?php
// database/migrations/2025_11_01_000100_create_customers_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();

            // TANPA relasi/constraint:
            // pakai kolom user_id biasa + index agar cepat dicari
            $table->unsignedBigInteger('user_id')->index();

            $table->string('full_name');
            $table->string('phone')->nullable();
            $table->string('id_number')->nullable(); // No KTP
            $table->text('address')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
