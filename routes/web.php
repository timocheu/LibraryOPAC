<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::inertia('browse', 'browse')->name('browse');

Route::inertia('librarian', 'librarian/index')->name('librarian');

Route::inertia('librarian/attendance', 'librarian/attendance')->name('librarian.attendance');

Route::inertia('librarian/user-management', 'librarian/user-management')->name('librarian.user-management');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
