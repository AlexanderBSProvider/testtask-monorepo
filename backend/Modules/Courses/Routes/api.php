<?php

use Illuminate\Support\Facades\Route;
use Modules\Courses\Http\Controllers\CourseController;

Route::prefix('api')->group(function () {
    Route::post('courses', [CourseController::class, 'store']);
    Route::get('courses/{id}', [CourseController::class, 'show']);
    Route::patch('courses/{id}', [CourseController::class, 'update']);
});
