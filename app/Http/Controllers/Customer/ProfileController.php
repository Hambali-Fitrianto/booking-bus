<?php // app/Http/Controllers/Customer/ProfileController.php
namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProfileController extends Controller
{
  public function show() {
    $c = Customer::firstOrCreate(['user_id'=>auth()->id()], ['full_name'=>auth()->user()->name]);
    return Inertia::render('Profile/Show', ['profile'=>$c]);
  }
  public function update(Request $r) {
    $data = $r->validate([
      'full_name'=>'required','phone'=>'nullable','id_number'=>'nullable','address'=>'nullable'
    ]);
    $c = Customer::firstOrCreate(['user_id'=>auth()->id()]);
    $c->update($data);
    return back()->with('success','Profil tersimpan.');
  }
}
