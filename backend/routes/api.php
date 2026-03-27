<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SupplierController;
use App\Http\Controllers\Api\CategoriesController;
use App\Http\Controllers\Api\LocationsController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ProductVariantController;
use App\Http\Controllers\Api\ProductPurchaseController;
use App\Http\Controllers\Api\PurchaseController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::prefix('v1')->group(function () {
    Route::apiResource('suppliers', SupplierController::class);
});

Route::prefix('v1')->group(function () {
    Route::apiResource('categories', CategoriesController::class);
    Route::post('categories/{id}/restore', [CategoriesController::class, 'restore']);
});

Route::prefix('v1')->group(function () {
    Route::apiResource('locations', LocationsController::class);
    Route::post('locations/{id}/restore', [LocationsController::class, 'restore']);
});

Route::prefix('v1')->group(function () {
    Route::apiResource('products', ProductController::class);
    Route::post('products/{id}/restore', [ProductController::class, 'restore']);
});

Route::prefix('v1')->group(function () {
    Route::apiResource('productvariant', ProductVariantController::class);
});

Route::prefix('v1')->group(function () {
    Route::apiResource('productpurchase', ProductPurchaseController::class);
    Route::post('/purchase-batch/variant-batch', [ProductPurchaseController::class, 'storeVariantAndBatch']);
});

Route::prefix('v1')->group(function () {
    Route::post('/purchase', [PurchaseController::class, 'store']);
});
