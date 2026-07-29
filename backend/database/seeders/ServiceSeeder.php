<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema; // Tambahan: Wajib panggil ini di atas

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Matikan proteksi relasi database sementara
        Schema::disableForeignKeyConstraints();

        // 2. Kosongkan data lama
        Service::truncate();

        // 3. Nyalakan kembali proteksi relasinya
        Schema::enableForeignKeyConstraints();

        // 4. Masukkan daftar harga asli Cruas Cleaning Shoes
        Service::create([
            'name' => 'Fast Clean',
            'description' => 'Pencucian kilat bagian luar dan midsole sepatu.',
            'price' => 20000
        ]);

        Service::create([
            'name' => 'Deep Clean',
            'description' => 'Pencucian menyeluruh luar, dalam, dan treatment detail.',
            'price' => 30000
        ]);

        Service::create([
            'name' => 'Kids Shoes',
            'description' => 'Pencucian khusus untuk sepatu ukuran anak-anak.',
            'price' => 15000
        ]);

        Service::create([
            'name' => 'Express',
            'description' => 'Layanan cuci super cepat dengan prioritas utama.',
            'price' => 35000
        ]);
    }
}