<?php

namespace App\Http\Controllers;

use App\Models\souris;
use Illuminate\Http\Request;

class SourisController extends Controller
{
    public function AfficherSouris(Request $request){
        $validation=$request->validate([
            'nom'=>'required',
            'description'=>'required',
            'price'=>'required',

        ]);
        $souris=souris::create($validation);
        return response()->json([
        'message'=>'soouri ajouter succes',
        'data'=>$souris,
        ],201);
    }
}
