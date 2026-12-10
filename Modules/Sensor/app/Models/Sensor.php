<?php

namespace Modules\Sensor\Models;

use Illuminate\Database\Eloquent\Model;

class Sensor extends Model
{
    public const JENIS = ['Kelembapan Tanah', 'Suhu', 'pH', 'Curah Hujan'];

    protected $table = 'sensors';

    protected $fillable = ['nama_sensor', 'jenis_sensor', 'lokasi_lahan', 'deskripsi', 'ambang_batas'];

    protected $casts = ['ambang_batas' => 'integer'];
}