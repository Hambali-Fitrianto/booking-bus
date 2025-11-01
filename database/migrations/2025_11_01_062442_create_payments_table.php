<?php
// database/migrations/2025_11_01_000500_create_payments_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();

            // TANPA foreign key (relasi nanti di Model)
            $table->uuid('booking_id')->index();

            $table->decimal('amount', 12, 2);
            $table->string('status')->default('submitted'); // submitted|approved|rejected
            $table->string('proof_path')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
