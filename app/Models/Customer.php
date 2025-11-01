<?php // app/Models/Customer.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model {
  protected $fillable = ['user_id','full_name','phone','id_number','address'];
  public function user() { return $this->belongsTo(User::class); }
  public function bookings() { return $this->hasMany(Booking::class); }
}
