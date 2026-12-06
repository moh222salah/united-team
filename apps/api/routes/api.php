<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('certificates/verify/{number}', [PublicController::class, 'verify'])->middleware('throttle:verify');
    Route::get('articles', [PublicController::class, 'articles']);
    Route::get('articles/{slug}', [PublicController::class, 'article']);
    Route::post('forms/{type}', [PublicController::class, 'submit'])->middleware('throttle:forms');

    Route::post('auth/login', [AuthController::class, 'login'])->middleware('throttle:login');

    Route::middleware(['auth:sanctum', 'admin'])->group(function () {
        Route::get('auth/me', [AuthController::class, 'me']);
        Route::post('auth/logout', [AuthController::class, 'logout']);

        Route::prefix('admin')->group(function () {
            Route::get('stats', [Admin\DashboardController::class, 'stats']);
            Route::get('submissions', [Admin\DashboardController::class, 'submissions']);
            Route::patch('submissions/{submission}', [Admin\DashboardController::class, 'updateSubmission']);
            Route::apiResource('certificates', Admin\CertificateController::class)->except('show');
            Route::apiResource('articles', Admin\ArticleController::class)->except('show');
        });
    });
});
