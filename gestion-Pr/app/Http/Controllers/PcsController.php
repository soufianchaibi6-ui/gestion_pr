<?php

namespace App\Http\Controllers;

use App\Models\Pcs;
use Illuminate\Http\Request;
use Nette\Schema\Message;
use Symfony\Contracts\Service\Attribute\Required;

class PcsController extends Controller
{
    public function Aficher(Request $request){
        $validated=$request->validate([
            'NOM'=>'required',
            'CPU'=>'required',
            'GPU'=>'required',
            'RAM'=>'required',
            'Stockage'=>'required',
            'Carte_mere'=>'required',
            'PSU'=>'required',
            'Price'=>'required',
            
        ]);

        $Pc=Pcs::create($validated);
        return response()->json([
            'Message'=>'PC ajouté avec succès',
            'data'=>$Pc,
            ],201);
        
    }
}
