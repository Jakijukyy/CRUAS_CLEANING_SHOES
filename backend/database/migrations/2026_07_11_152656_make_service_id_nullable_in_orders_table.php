<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            // Ubah service_id jadi nullable karena service_name sudah dipakai sebagai gantinya
            $table->unsignedBigInteger('service_id')->nullable()->change();

            // Ubah shoe_description jadi nullable jika ada
            if (Schema::hasColumn('orders', 'shoe_description')) {
                $table->text('shoe_description')->nullable()->change();
            }
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->unsignedBigInteger('service_id')->nullable(false)->change();
        });
    }
};
