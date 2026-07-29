<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\BlogController;
use App\Http\Controllers\Admin\ContactController;
use App\Http\Controllers\Admin\CourseController;
use App\Http\Controllers\Admin\DashboardController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/admin');

Route::prefix('admin')->name('admin.')->group(function () {
    // Guest
    Route::get('login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('login', [AuthController::class, 'login'])->middleware('throttle:6,1');

    // Authenticated
    Route::middleware('auth')->group(function () {
        Route::post('logout', [AuthController::class, 'logout'])->name('logout');

        Route::get('/', DashboardController::class)->name('dashboard');

        Route::patch('courses/{course}/toggle', [CourseController::class, 'toggle'])->name('courses.toggle');
        Route::resource('courses', CourseController::class)->except('show');

        Route::patch('blogs/{blog}/toggle', [BlogController::class, 'toggle'])->name('blogs.toggle');
        Route::resource('blogs', BlogController::class)->except('show');

        Route::get('contacts/export', [ContactController::class, 'export'])->name('contacts.export');
        Route::resource('contacts', ContactController::class)->only(['index', 'show', 'update', 'destroy']);
    });
});
