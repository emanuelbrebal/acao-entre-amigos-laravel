<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\DemoLoginController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\CompraController;
use App\Http\Controllers\CotaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RifaController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('welcome'))->name('home');

Route::get('/rifas', [RifaController::class, 'index'])->name('rifas.index');
Route::get('/rifas/{rifa}', [RifaController::class, 'show'])->whereNumber('rifa')->name('rifas.show');

Route::post('/demo/{papel}', DemoLoginController::class)
    ->whereIn('papel', ['comprador', 'organizador'])
    ->middleware('throttle:30,1')
    ->name('demo.login');

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])->middleware('throttle:5,1');
    Route::get('/registro', [RegisteredUserController::class, 'create'])->name('register');
    Route::post('/registro', [RegisteredUserController::class, 'store'])->middleware('throttle:5,1,registro');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');
    Route::get('/minhas-cotas', [CotaController::class, 'index'])->name('cotas.index');
    Route::patch('/perfil', [ProfileController::class, 'update'])->name('perfil.update');

    // Mutações sempre em POST/PATCH, nunca GET; a autorização está na Policy/FormRequest.
    Route::get('/rifas/criar', [RifaController::class, 'create'])->name('rifas.create');
    Route::post('/rifas', [RifaController::class, 'store'])->name('rifas.store');
    Route::get('/minhas-rifas', [RifaController::class, 'minhas'])->name('rifas.minhas');
    Route::post('/rifas/{rifa}/comprar', [CompraController::class, 'store'])->whereNumber('rifa')->name('rifas.comprar');
    Route::patch('/rifas/{rifa}/ativar', [RifaController::class, 'ativar'])->name('rifas.ativar');
    Route::patch('/rifas/{rifa}/desativar', [RifaController::class, 'desativar'])->name('rifas.desativar');
});
