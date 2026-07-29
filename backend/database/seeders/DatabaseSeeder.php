<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Service::firstOrCreate(
            ['name' => 'Fast Clean'],
            [
                'description' => 'Pembersihan cepat untuk sepatu sehari-hari yang ingin tampil segar.',
                'price' => 20000,
            ]
        );

        Service::firstOrCreate(
            ['name' => 'Deep Clean'],
            [
                'description' => 'Perawatan intensif untuk noda membandel dan bau yang kuat.',
                'price' => 30000,
            ]
        );

        Service::firstOrCreate(
            ['name' => 'Express'],
            [
                'description' => 'Layanan cepat untuk kebutuhan mendesak dalam waktu singkat.',
                'price' => 35000,
            ]
        );
    }
}
