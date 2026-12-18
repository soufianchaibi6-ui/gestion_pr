<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PcPortable extends Model
{
    protected $table='_pc_portable';
    protected $fillable = [
        "NOM",
        "CPU",
        "GPU",
        "RAM",
        "Stockage",
        "Ecran",
        "Battrie",
        "Price",
        'photo',
        'status',
        'type',
    ];
}
