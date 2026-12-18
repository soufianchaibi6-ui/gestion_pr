<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ecrans extends Model
{
    protected $table="ecrans";
    protected $fillable = [
        "nom",
        "description",
        "price",
        'photo',
        'status',
        'type',
    ];
}
