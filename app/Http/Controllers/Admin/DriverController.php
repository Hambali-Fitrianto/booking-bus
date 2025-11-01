<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Driver;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DriverController extends Controller
{
    public function index(Request $r)
    {
        $q = Driver::query()->orderBy('name');
        if ($r->filled('q')) {
            $q->where(function($qq) use ($r){
                $qq->where('name','ILIKE','%'.$r->q.'%')
                   ->orWhere('phone','ILIKE','%'.$r->q.'%')
                   ->orWhere('license_no','ILIKE','%'.$r->q.'%');
            });
        }
        return Inertia::render('Admin/Drivers/Index', [
            'filters' => $r->only('q'),
            'drivers' => $q->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Drivers/Form', ['driver'=>null]);
    }

    public function store(Request $r)
    {
        $data = $r->validate([
            'name'       => 'required|string|max:100',
            'phone'      => 'nullable|string|max:30',
            'license_no' => 'required|string|max:50',
        ]);
        Driver::create($data);
        return to_route('admin.drivers.index')->with('success','Driver ditambahkan.');
    }

    public function edit(Driver $driver)
    {
        return Inertia::render('Admin/Drivers/Form', compact('driver'));
    }

    public function update(Request $r, Driver $driver)
    {
        $data = $r->validate([
            'name'       => 'required|string|max:100',
            'phone'      => 'nullable|string|max:30',
            'license_no' => 'required|string|max:50',
        ]);
        $driver->update($data);
        return to_route('admin.drivers.index')->with('success','Driver diupdate.');
    }

    public function destroy(Driver $driver)
    {
        $driver->delete();
        return back()->with('success','Driver dihapus.');
    }
}
