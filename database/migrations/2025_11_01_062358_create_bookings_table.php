<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            // UUID primary key
            $table->uuid('id')->primary();

            // Relasi (tanpa FK fisik, tetap diindeks)
            $table->unsignedBigInteger('schedule_id')->index();
            $table->unsignedBigInteger('customer_id')->index();

            // Status
            $table->enum('status', [
                'pending',
                'waiting_payment',
                'paid',
                'confirmed',
                'checked_in',
                'cancelled',
            ])->default('pending');

            // Nominal (pakai 2 desimal)
            $table->decimal('total_amount', 12, 2)->default(0);

            // Bukti & waktu pelunasan
            $table->string('payment_proof_path')->nullable();
            $table->timestampTz('paid_at')->nullable();

            // Timestamps (timezone)
            $table->timestamps();

            // Indeks bantu
            $table->index(['customer_id', 'status']);
            $table->index(['schedule_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
