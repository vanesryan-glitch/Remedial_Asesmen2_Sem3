<?php

use Illuminate\Support\Facades\Route;
use Modules\Laporan\Http\Controllers\LaporanController;

Route::middleware('auth')->prefix('laporan')->group(function () {
    Route::get('/', [LaporanController::class, 'index'])->name('laporan.index');
    Route::get('data', [LaporanController::class, 'data'])->name('laporan.data');

    // Petani mengirim dan mengubah laporan miliknya; admin hanya melihat dan menghapus
    Route::post('/', [LaporanController::class, 'store'])->middleware('role:petani')->name('laporan.store');
    Route::put('{laporan}', [LaporanController::class, 'update'])->middleware('role:petani')->name('laporan.update');
    Route::delete('{laporan}', [LaporanController::class, 'destroy'])->middleware('role:admin,petani')->name('laporan.destroy');
});