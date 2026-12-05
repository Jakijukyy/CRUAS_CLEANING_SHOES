<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Pastikan kolom status adalah string/varchar biasa (bukan enum)
        // Kompatibel dengan MySQL dan PostgreSQL
        Schema::table('orders', function (Blueprint $table) {
            $table->string('status', 50)->default('Pending')->change();
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('status', 50)->default('Pending')->change();
        });
    }
};
