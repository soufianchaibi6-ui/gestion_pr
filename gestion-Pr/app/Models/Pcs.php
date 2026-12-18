<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pcs extends Model
{
    protected $table='pcs';
    protected $fillable=[
        "NOM",
        "CPU",
        "GPU",
        "RAM",
        "Stockage",
        "Carte_mere",
        "PSU",
        "Price",
        'photo',
        'status',
        'type',
    ];
}
