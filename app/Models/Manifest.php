<?php // app/Models/Manifest.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Manifest extends Model {
  protected $fillable = ['schedule_id','bus_id','driver_id','printed_at'];
  protected $casts = ['printed_at'=>'datetime'];
  public function schedule(){ return $this->belongsTo(Schedule::class); }
  public function bus(){ return $this->belongsTo(Bus::class); }
  public function driver(){ return $this->belongsTo(Driver::class); }
}
