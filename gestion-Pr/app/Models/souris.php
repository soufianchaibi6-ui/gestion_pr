<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class souris extends Model
{
    protected $table='souris';
    protected $fillable = [
        'nom',
        'description',
        'price',
        'photo',
        'status',
        'type',
    ];
}
