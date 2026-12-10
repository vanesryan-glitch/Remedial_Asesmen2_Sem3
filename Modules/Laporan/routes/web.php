<?php

use Illuminate\Support\Facades\Route;
use Modules\Laporan\Http\Controllers\LaporanController;

Route::resource('laporans', LaporanController::class)->names('laporan');
