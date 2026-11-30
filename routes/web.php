<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\MaterialController;

Route::inertia('/', 'welcome')->name('home');

Route::inertia('browse', 'browse')->name('browse');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')
        ->name('dashboard');

    // Material
    Route::resource('materials', MaterialController::class);
});

require __DIR__.'/settings.php';
