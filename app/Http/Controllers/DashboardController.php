<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();
        $admin = $user->role === 'admin';

        // Schema::hasTable agar dashboard tidak error sebelum tabel dibuat
        $jumlahSensor = Schema::hasTable('sensors') ? DB::table('sensors')->count() : 0;
        $jumlahLaporan = Schema::hasTable('laporans')
            ? DB::table('laporans')->when(! $admin, fn ($q) => $q->where('user_id', $user->id))->count()
            : 0;

        return Inertia::render('dashboard', [
            'jumlahSensor' => $jumlahSensor,
            'jumlahLaporan' => $jumlahLaporan,
        ]);
    }
}