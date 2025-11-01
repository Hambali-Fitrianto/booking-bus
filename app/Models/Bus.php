<?php
// app/Models/Bus.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bus extends Model
{
    protected $fillable = [
        'code',
        'name',
        'plate_number',
        'seat_capacity',
        'description',
    ];

    protected $casts = [
        'seat_capacity' => 'integer',
        'created_at'    => 'datetime',
        'updated_at'    => 'datetime',
    ];
}
