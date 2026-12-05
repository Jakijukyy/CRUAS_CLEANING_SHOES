<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            // Tambah service_id nullable jika belum ada
            if (!Schema::hasColumn('orders', 'service_id')) {
                $table->unsignedBigInteger('service_id')->nullable();
            }
            // Tambah shoe_description nullable jika belum ada
            if (!Schema::hasColumn('orders', 'shoe_description')) {
                $table->text('shoe_description')->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            if (Schema::hasColumn('orders', 'service_id')) {
                $table->dropColumn('service_id');
            }
            if (Schema::hasColumn('orders', 'shoe_description')) {
                $table->dropColumn('shoe_description');
            }
        });
    }
};
