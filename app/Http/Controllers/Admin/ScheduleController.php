<?php
// app/Http/Controllers/Admin/ScheduleController.php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ScheduleController extends Controller
{
    public function index(Request $r)
    {
        $q = Schedule::query()
            ->orderByDesc('depart_date')
            ->orderBy('depart_time');

        return Inertia::render('Admin/Schedules/Index', [
            'schedules' => $q->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Schedules/Form', ['schedule' => null]);
    }

    public function store(Request $r)
    {
        $data = $r->validate([
            'route_from'    => 'required|string',
            'route_to'      => 'required|string',
            'depart_date'   => 'required|date',
            'depart_time'   => 'required',
            'seat_capacity' => 'required|integer|min:1',
            'price'         => 'required|numeric|min:0',
        ]);

        // Mutator model akan normalisasi depart_time
        Schedule::create($data);

        return redirect()
            ->route('admin.schedules.index')
            ->with('success', 'Jadwal dibuat.');
    }

    public function edit(Schedule $schedule)
    {
        return Inertia::render('Admin/Schedules/Form', compact('schedule'));
    }

    public function update(Request $r, Schedule $schedule)
    {
        $data = $r->validate([
            'route_from'    => 'required|string',
            'route_to'      => 'required|string',
            'depart_date'   => 'required|date',
            'depart_time'   => 'required',
            'seat_capacity' => 'required|integer|min:1',
            'price'         => 'required|numeric|min:0',
            'is_locked'     => 'sometimes|boolean',
        ]);

        $schedule->update($data);

        return redirect()
            ->route('admin.schedules.index')
            ->with('success', 'Jadwal diupdate.');
    }

    public function destroy(Schedule $schedule)
    {
        $schedule->delete();
        return back()->with('success', 'Jadwal dihapus.');
    }
}
