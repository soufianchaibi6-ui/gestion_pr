<?php


use App\Http\Controllers\AdminController;
use App\Http\Controllers\ClavierController;
use App\Http\Controllers\EcranController;
use App\Http\Controllers\PcPortableController;
use App\Http\Controllers\PcsController;
use App\Http\Controllers\SourisController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/Admin/login',[AdminController::class, 'login']);

Route::post('/ajouter' ,[PcsController::class, 'Aficher']);
Route::get('/Retour' ,[PcsController::class, 'Retour']);

Route::post('/PcPortable',[PcPortableController::class,'storPcPortable']);
Route::get('/PcPortable' ,[PcPortableController::class, 'Retour']);

Route::post('/souri',[SourisController::class , 'AfficherSouris']);
Route::get('/souri' ,[SourisController::class, 'Retour']);

Route::post('/clavier',[ClavierController::class,'AfficherClavier']);
Route::get('/clavier' ,[ClavierController::class, 'Retour']);

Route::post("/ecran",[EcranController::class,'AfficherEcran']);
Route::get('/ecran' ,[EcranController::class, 'Retour']);
