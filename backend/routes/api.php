<?php

use App\Http\Controllers\Api\AccommodationController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FeedbackController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\TicketCommentController;
use App\Http\Controllers\Api\TicketController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    Route::post('feedback',                 [FeedbackController::class, 'store']);
    Route::get('tickets/track/{reference}', [TicketController::class,   'track']);
    Route::post('auth/login',               [AuthController::class,     'login']);
    Route::post('auth/forgot-password',     [AuthController::class,     'forgotPassword']);
    Route::post('auth/reset-password',      [AuthController::class,     'resetPassword']);

    Route::middleware('auth:sanctum')->group(function () {

        Route::post('auth/logout', [AuthController::class, 'logout']);
        Route::get('auth/me',      [AuthController::class, 'me']);

        Route::middleware('can:manageUsers')->prefix('admin')->group(function () {
            Route::get('users',                         [AdminController::class, 'listUsers']);
            Route::post('users',                        [AdminController::class, 'createUser']);
            Route::patch('users/{user}',                [AdminController::class, 'updateUser']);
            Route::patch('users/{user}/deactivate',     [AdminController::class, 'deactivateUser']);
            Route::patch('users/{user}/reset-password', [AdminController::class, 'resetUserPassword']);
        });

        Route::get('tickets',                    [TicketController::class, 'index']);
        Route::post('tickets',                   [TicketController::class, 'store']);
        Route::get('tickets/{ticket}',           [TicketController::class, 'show']);
        Route::patch('tickets/{ticket}/status',  [TicketController::class, 'updateStatus']);
        Route::patch('tickets/{ticket}/assign',  [TicketController::class, 'assign']);
        Route::post('tickets/{ticket}/comments', [TicketCommentController::class, 'store']);

        Route::get('services',           [ServiceController::class, 'index']);
        Route::get('services/{service}', [ServiceController::class, 'show']);

        Route::prefix('accommodations')->group(function () {
            Route::get('hostels',                          [AccommodationController::class, 'hostels']);
            Route::get('hostels/{hostel}',                 [AccommodationController::class, 'hostel']);
            Route::get('hostels/{hostel}/rooms',           [AccommodationController::class, 'rooms']);
            Route::get('hostels/{hostel}/rooms/{room}',    [AccommodationController::class, 'room']);
            Route::post('rooms/{room}/check-availability', [AccommodationController::class, 'checkAvailability']);
            Route::post('bookings',                        [AccommodationController::class, 'createBooking']);
            Route::get('bookings/guest',                   [AccommodationController::class, 'guestBookings']);
            Route::get('bookings/{booking}',               [AccommodationController::class, 'booking']);
            Route::delete('bookings/{booking}',            [AccommodationController::class, 'cancelBooking']);
        });

        Route::middleware('can:viewReports')->group(function () {
            Route::get('reports/campuses',    [ReportController::class, 'campuses']);
            Route::get('reports/departments', [ReportController::class, 'departments']);
            Route::get('reports/export',      [ReportController::class, 'export']);
        });
    });
});