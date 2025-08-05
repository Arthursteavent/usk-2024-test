<?php

use App\Http\Controllers\Auth;
use App\Http\Controllers\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/register', [Auth::class, 'register']);
Route::post('/', [Auth::class, 'login']);
Route::get('/home',[ProductController::class, 'index']);