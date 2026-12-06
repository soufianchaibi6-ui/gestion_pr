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

        ]);
        $PcPortable=PcPortable::create($validation);
        return response()->json([
            'message'=>'Pc ajouter avec succes ',
            'data'=>$PcPortable,
        ],201);

    }
}
