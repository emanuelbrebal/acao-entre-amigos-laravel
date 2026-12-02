<?php

use App\Http\Controllers\LoginController;
use App\Http\Controllers\RifaController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('welcome'))->name('home');

// Placeholders Inertia (as telas reais chegam nas AEA-10 e AEA-11).
Route::get('/rifas', fn () => Inertia::render('rifas/index'))->name('redirecionarHome');
Route::get('/login', fn () => Inertia::render('auth/login'))->name('redirecionarLogin');

Route::controller(LoginController::class)->group(function () {
    Route::post('/criar-registro', 'criarRegistro')->name('criarRegistro');
    Route::post('/fazer-login', 'fazerLogin')->name('fazerLogin');
    Route::post('/logout', 'fazerLogout')->name('fazerLogout');
});

Route::controller(RifaController::class)->middleware('usuarioLogado')->group(function () {
    Route::post('/create-raffle/store', 'store')->name('cadastrarRifa');
    Route::post('/buy-raffle-numbers', 'buyRaffleNumbers')->name('buyRaffleNumbers');
});
