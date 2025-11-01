<?php
// app/Models/Schedule.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

class Schedule extends Model
{
    protected $fillable = [
        'route_from',
        'route_to',
        'depart_date',
        'depart_time',
        'seat_capacity',
        'price',
        'is_locked',
    ];

    protected $casts = [
        'depart_date' => 'date:Y-m-d',
        'is_locked'   => 'boolean',
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    // Normalisasi jam disimpan HH:MM:SS
    public function setDepartTimeAttribute($value): void
    {
        if ($value === null || $value === '') {
            $this->attributes['depart_time'] = '00:00:00';
            return;
        }
        $this->attributes['depart_time'] = Carbon::parse($value)->format('H:i:s');
    }

    // Gabungkan tanggal+jam tanpa concat string
    public function isPast(): bool
    {
        $date = $this->depart_date instanceof Carbon
            ? $this->depart_date->copy()
            : Carbon::parse($this->depart_date);

        $date->setTimeFromTimeString($this->depart_time ?: '00:00:00');

        return now()->greaterThan($date);
    }
}
