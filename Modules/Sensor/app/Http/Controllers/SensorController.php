<?php

namespace Modules\Sensor\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Sensor\Http\Requests\SensorRequest;
use Modules\Sensor\Models\Sensor;

class SensorController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));

        $sensors = Sensor::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('nama_sensor', 'like', "%{$search}%")
                        ->orWhere('jenis_sensor', 'like', "%{$search}%")
                        ->orWhere('lokasi_lahan', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Sensor::index', [
            'sensors' => $sensors,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Sensor::create', ['jenisOptions' => Sensor::JENIS]);
    }

    public function store(SensorRequest $request): RedirectResponse
    {
        Sensor::create($request->validated());

        return redirect('/sensor');
    }

    public function edit(Sensor $sensor): Response
    {
        return Inertia::render('Sensor::edit', [
            'sensor' => $sensor,
            'jenisOptions' => Sensor::JENIS,
        ]);
    }

    public function update(SensorRequest $request, Sensor $sensor): RedirectResponse
    {
        $sensor->update($request->validated());

        return redirect('/sensor');
    }

    public function destroy(Sensor $sensor): RedirectResponse
    {
        $sensor->delete();

        return redirect('/sensor');
    }
}