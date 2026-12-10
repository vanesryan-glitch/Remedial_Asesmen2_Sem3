<?php

use Illuminate\Support\Facades\Route;
use Modules\Sensor\Http\Controllers\SensorController;

Route::resource('sensors', SensorController::class)->names('sensor');
