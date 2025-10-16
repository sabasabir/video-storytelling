<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Auth\GoogleController;
use App\Http\Controllers\LikeController;
use App\Http\Controllers\VideoController;
use Illuminate\Http\Request;

// routes/web.php


Route::get('/', function () {
    if (Auth::check()) {
        return redirect('/dashboard'); // or wherever you want logged-in users to go
    }
    return redirect('/login');
});



$reactRoutes = [
    'login',
    'auth',
    'forgot-password',
    'reset-password',
    'change-password',
    'dashboard',
    'watch',
];

// 🔹 Any of these paths should load the React SPA
foreach ($reactRoutes as $route) {
    Route::view("/{$route}", 'app')->name("react.{$route}");
    Route::view("/{$route}/{any}", 'app')->where('any', '.*');
}


Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);



Route::get('auth/google', [GoogleController::class, 'redirectToGoogle'])->name('google.login');
Route::get('auth/google/callback', [GoogleController::class, 'handleGoogleCallback']);


Route::middleware('auth:sanctum')->group(function () {
    Route::get('/get/videos', [VideoController::class, 'get'])->name('videos.get');
    Route::get('/videos/{id}', [VideoController::class, 'show'])->name('videos.show');
    Route::get('/videos/{video}/stream', [VideoController::class, 'stream'])->name('videos.stream');
    Route::post('/videos/chunks', [VideoController::class, 'uploadChunk'])->name('videos.chunks');
    Route::post('/videos/{video}/thumbnail', [VideoController::class, 'storeThumbnail']);
    Route::delete('/videos/{video}', [VideoController::class, 'destroy'])->name('videos.destroy');
    
    Route::get('/videos/{video}/like-status', [LikeController::class, 'status']);
    Route::post('/videos/{videoId}/like', [LikeController::class, 'toggle'])->name('videos.like');
    Route::get('/likes/count/{type}/{id}', [LikeController::class, 'count'])->name('likes.count');

    Route::post('password/change', [AuthController::class, 'changePassword'])->name('password.change');
    Route::get('/get/user', function (Request $request) {
        return response()->json($request->user());
    });
});



Route::post('password/email', [ForgotPasswordController::class, 'sendResetLinkEmail']);
Route::post('password/reset', [ResetPasswordController::class, 'reset']);



Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
