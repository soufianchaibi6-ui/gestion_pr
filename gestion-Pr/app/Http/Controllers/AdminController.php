<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function login (Request $request){
        $request->validate([
            'email'=>'required|email',
            'password'=>'required'
        ]);
        $admin= Admin::where('email',$request->email)->first() ;
        if (!$admin || !Hash::check($request->password,$admin->password)){
            return response()->json([
                'message'=>'email ou mot de passe incorrect '
            ],401);
  
        } 
        return response()->json([
                'message'=>'connection reussi',
                'admin'=>$admin
        ]);
    }

}
