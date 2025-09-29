<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class customer extends Model
{
     protected $fillable = [
        'Nombre',
        'Documento',
        'Telefono',
        'Email',
    ];
    public function User()
    {
        return $this->belongsTo(User::class);
    }
       public function usermany()
    {
        return $this->hasMany(User::class);
    }
    
    
}


