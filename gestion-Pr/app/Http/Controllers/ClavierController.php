<?php

namespace App\Http\Controllers;

use App\Models\clavier;
use Illuminate\Http\Request;

class ClavierController extends Controller
{
    public function AfficherClavier(Request $request){
        $validation=$request->validate([
            'nom'=>'required',
            'description'=>'required',
            'price'=>'required',
        ]);
        $clavier=clavier::create($validation);
            return response()->json([
                'message'=>'clavier ajouter succes',
                'data'=>$clavier,
            ],201);
        
    }
    
}
