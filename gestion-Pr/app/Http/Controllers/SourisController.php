<?php

namespace App\Http\Controllers;

use App\Models\souris;
use Illuminate\Auth\Events\Validated;
use Illuminate\Http\Request;

class SourisController extends Controller
{
    public function AfficherSouris(Request $request){
        $validation=$request->validate([
            'nom'=>'required',
            'description'=>'required',
            'price'=>'required',
            'photo'=>'required|image|max:2048|mimes:jpg,jpeg,png,webp',
            'status'=>'required',
            'type'=>'required',
        ]);
        $photo=$request->file('photo')->store('souris','public');
        $validation['photo']=$photo;
        $souris=souris::create($validation);
        return response()->json([
        'message'=>'souri ajouter succes',
        'data'=>$souris ,
        ],201);
    }
    public function Retour(){
        return response()->json(souris::all());
    }
}
