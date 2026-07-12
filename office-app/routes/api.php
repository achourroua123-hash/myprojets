
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\AuthController;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/employees',[App\Http\Controllers\EmployeeController::class, 'index']);
    Route::post('/save',[App\Http\Controllers\EmployeeController::class, 'store']);
    Route::put('/update/{id}',[App\Http\Controllers\EmployeeController::class, 'update']);
    Route::delete('/delete/{id}',[App\Http\Controllers\EmployeeController::class, 'destroy']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::put('/user', [App\Http\Controllers\AuthController::class, 'update']);
});