<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::create('orders', function (Blueprint $table) {
        $table->id();
        // Menghubungkan pesanan ke ID user yang login
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        $table->string('service_name');
        $table->integer('quantity');
        $table->string('pickup_method'); // 'Ambil Sendiri' atau 'Antar Jemput'
        $table->integer('total_price');
        $table->string('status')->default('Pending'); // Pending, Proses, Selesai
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
