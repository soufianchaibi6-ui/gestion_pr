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
            'photo'=>'required|image|max:2048|mimes:jpg,jpeg,png,webp',
            'status'=>'required',
            'type'=>'required',
            
        ]);

        $photo=$request->file('photo')->store('pcs','public');
        $validated['photo']=$photo;
        $Pc=Pcs::create($validated);
        return response()->json([
            'message'=>'PC ajouté avec succès',
            'data'=>$Pc,
            ],201);
        
    }
    public function Retour(){
        return response()->json(Pcs::all());
    }
}
