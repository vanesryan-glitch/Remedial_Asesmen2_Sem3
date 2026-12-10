<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Sensor\Models\Sensor;

class SensorSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['Sensor Kelembapan A1', 'Kelembapan Tanah', 'Lahan Padi Majalaya', 'Memantau kelembapan tanah sawah', 30],
            ['Sensor Suhu B2', 'Suhu', 'Kebun Sayur Soreang', 'Memantau suhu udara kebun sayur', 35],
            ['Sensor pH C3', 'pH', 'Lahan Kentang Pangalengan', 'Memantau keasaman tanah', 6],
            ['Sensor Curah Hujan D4', 'Curah Hujan', 'Kebun Teh Ciwidey', 'Memantau curah hujan harian (mm)', 50],
        ];

        foreach ($data as [$nama, $jenis, $lokasi, $deskripsi, $batas]) {
            Sensor::firstOrCreate(
                ['nama_sensor' => $nama],
                ['jenis_sensor' => $jenis, 'lokasi_lahan' => $lokasi, 'deskripsi' => $deskripsi, 'ambang_batas' => $batas]
            );
        }
    }
}