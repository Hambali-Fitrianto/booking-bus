<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BookingItem extends Model
{
    protected $fillable = [
        'booking_id',
        'seat_number',
        'passenger_name',
        'passenger_phone',
        'checked_in',
    ];

    protected $casts = [
        'seat_number'     => 'integer',
        'checked_in'      => 'boolean',
        'passenger_name'  => 'string',
        'passenger_phone' => 'string',
        'created_at'      => 'datetime',
        'updated_at'      => 'datetime',
    ];

    /* Relationships */
    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }
}
