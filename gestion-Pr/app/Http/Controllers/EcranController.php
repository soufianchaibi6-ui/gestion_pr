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
            'photo'=>'required||image||max:2048|mimes:jpg,jpeg,png,webp',
            'status'=>'required',
            'type'=>'required',
        ]);
        $photo=$request->file('photo')->store('ecran','public');
        $validation['photo']=$photo;
        $ecran=ecrans::create($validation);
            return response()->json([
                'message'=>'clavier ajouter succes',
                'data'=>$ecran,
            ],201);
        
    }
    public function Retour(){
        return response()->json(ecrans::all());
    }
}
