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
            'photo'=>'required|image|max:2048|mimes:jpg,jpeg,png,webp',
            'status'=>'required',
            'type'=>'required',

        ]);
        $photo=$request->file('photo')->store('clavier','public');
        $validation['photo'] =$photo ;
        $clavier=clavier::create($validation);
            return response()->json([
                'message'=>'clavier ajouter succes',
                'data'=>$clavier,
            ],201);
        
    }
    public function Retour(){
        return response()->json(clavier::all());
    }
    
    
}
