<?php

namespace App\Http\Controllers;

use App\Models\ecrans;
use Illuminate\Http\Request;

class EcranController extends Controller
{
    public function AfficherEcran(Request $request){
        $validation=$request->validate([
            'nom'=>'required',
            'description'=>'required',
            'price'=>'required',
        ]);
        $ecran=ecrans::create($validation);
            return response()->json([
                'message'=>'clavier ajouter succes',
                'data'=>$ecran,
            ],201);
        
    }
}
