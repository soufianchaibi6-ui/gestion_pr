<?php

namespace App\Http\Controllers;

use App\Models\PcPortable;
use Illuminate\Http\Request;

class PcPortableController extends Controller
{
    public function storPcPortable(Request $request){
        $validation=$request->validate([
        "NOM"=>'required',
        "CPU"=>'required',
        "GPU"=>'required',
        "RAM"=>'required',
        "Stockage"=>'required',
        "Ecran"=>'required',
        "Battrie"=>'required',
        "Price"=>'required',
        'photo'=>'required|image|max:2048|mimes:jpg,jpeg,png,webp',
        'status'=>'required',
        'type'=>'required',

        ]);
        $photo=$request->file('photo')->store('Pcportable','public');
        $validation['photo']=$photo;
        $PcPortable=PcPortable::create($validation);
        return response()->json([
            'message'=>'Pc ajouter avec succes ',
            'data'=>$PcPortable,
        ],201);

    }
    public function Retour(){
        return response()->json(PcPortable::all());
    }
}
