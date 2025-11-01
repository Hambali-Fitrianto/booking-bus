<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Bus;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BusController extends Controller
{
    public function index(Request $r)
    {
        $q = Bus::query()->orderBy('code');
        if ($r->filled('q')) {
            $q->where(function($qq) use ($r) {
                $qq->where('code','ILIKE','%'.$r->q.'%')
                   ->orWhere('plate_number','ILIKE','%'.$r->q.'%');
            });
        }
        return Inertia::render('Admin/Buses/Index', [
            'filters' => $r->only('q'),
            'buses'   => $q->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Buses/Form', ['bus' => null]);
    }

    public function store(Request $r)
    {
        $data = $r->validate([
            'code'        => 'required|string|max:50|unique:buses,code',
            'plate_number'=> 'required|string|max:50',
            'seat_count'  => 'required|integer|min:1',
        ]);

        Bus::create($data);
        return to_route('admin.buses.index')->with('success','Bus ditambahkan.');
    }

    public function edit(Bus $bus)
    {
        return Inertia::render('Admin/Buses/Form', compact('bus'));
    }

    public function update(Request $r, Bus $bus)
    {
        $data = $r->validate([
            'code'        => 'required|string|max:50|unique:buses,code,'.$bus->id,
            'plate_number'=> 'required|string|max:50',
            'seat_count'  => 'required|integer|min:1',
        ]);

        $bus->update($data);
        return to_route('admin.buses.index')->with('success','Bus diupdate.');
    }

    public function destroy(Bus $bus)
    {
        $bus->delete();
        return back()->with('success','Bus dihapus.');
    }
}
