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
    Schema::create('services', function (Blueprint $table) {
        $table->id();
        $table->string('name');          // Nama layanan (Contoh: Deep Clean, Unyellowing)
        $table->text('description')->nullable(); // Penjelasan/detail apa saja yang dicuci
        $table->integer('price');        // Harga layanan (Contoh: 50000)
        $table->timestamps();            // Otomatis mencatat waktu dibuat & diubah
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
