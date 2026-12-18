<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class clavier extends Model
{
    protected $table="clavier";
    protected $fillable = [
        "nom",
        "description",
        "price",
        'photo',
        'status',
        'type',
    ];
}
