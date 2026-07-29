<?php

use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\CourseController;
use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ContactController as AdminContactController;
use App\Http\Controllers\Admin\CourseController as AdminCourseController;
use App\Http\Controllers\Admin\BlogController as AdminBlogController;
use Illuminate\Support\Facades\Route;

/*
| Public & Admin JSON API consumed by the React frontend (Vite dev server on :5173).
| Prefix: /api
*/

Route::get('/health', fn () => ['ok' => true, 'app' => config('app.name')]);

// Public API
Route::get('/courses', [CourseController::class, 'index']);
Route::get('/courses/{slug}', [CourseController::class, 'show']);

Route::get('/blogs', [BlogController::class, 'index']);
Route::get('/blogs/{slug}', [BlogController::class, 'show']);

Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:10,1');

// Admin API
Route::prefix('admin')->group(function () {
    Route::post('login', function (\Illuminate\Http\Request $request) {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (\Illuminate\Support\Facades\Auth::attempt($credentials)) {
            $user = \Illuminate\Support\Facades\Auth::user();
            return response()->json([
                'ok' => true,
                'user' => [
                    'name' => $user->name,
                    'email' => $user->email,
                ],
                'token' => 'admin-session-active',
            ]);
        }

        return response()->json(['message' => 'Invalid email or password.'], 401);
    });

    Route::get('contacts', [AdminContactController::class, 'index']);
    Route::get('contacts/export', [AdminContactController::class, 'export']);
    Route::patch('contacts/{contact}', [AdminContactController::class, 'update']);
});
