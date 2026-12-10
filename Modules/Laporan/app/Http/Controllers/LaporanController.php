<?php

namespace Modules\Laporan\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Laporan\Http\Requests\LaporanRequest;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class LaporanController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Laporan::index', [
            'sensors' => Sensor::orderBy('nama_sensor')->get(['id', 'nama_sensor', 'lokasi_lahan']),
        ]);
    }

    public function data(Request $request): JsonResponse
    {
        $user = $request->user();

        $query = Laporan::with(['sensor:id,nama_sensor,lokasi_lahan', 'user:id,name'])->latest();

        if ($user->role !== 'admin') {
            $query->where('user_id', $user->id);
        }

        return response()->json([
            'data' => $query->get()->map(fn (Laporan $l) => $this->format($l, $request)),
        ]);
    }

    public function store(LaporanRequest $request): JsonResponse
    {
        $data = $request->validated();
        unset($data['file_bukti']);
        $data['user_id'] = $request->user()->id;

        if ($request->hasFile('file_bukti')) {
            $file = $request->file('file_bukti');
            $data['file_bukti'] = $file->store('bukti', 'public');
            $data['nama_file'] = $file->getClientOriginalName();
        }

        $laporan = Laporan::create($data)->load(['sensor:id,nama_sensor,lokasi_lahan', 'user:id,name']);

        return response()->json([
            'message' => 'Laporan berhasil dikirim.',
            'data' => $this->format($laporan, $request),
        ], 201);
    }

    public function update(LaporanRequest $request, Laporan $laporan): JsonResponse
    {
        abort_unless($laporan->user_id === $request->user()->id, 403, 'Anda hanya dapat mengubah laporan milik sendiri.');

        $data = $request->validated();
        unset($data['file_bukti']);

        if ($request->hasFile('file_bukti')) {
            if ($laporan->file_bukti) {
                Storage::disk('public')->delete($laporan->file_bukti);
            }
            $file = $request->file('file_bukti');
            $data['file_bukti'] = $file->store('bukti', 'public');
            $data['nama_file'] = $file->getClientOriginalName();
        }

        $laporan->update($data);
        $laporan->load(['sensor:id,nama_sensor,lokasi_lahan', 'user:id,name']);

        return response()->json([
            'message' => 'Laporan berhasil diperbarui.',
            'data' => $this->format($laporan, $request),
        ]);
    }

    public function destroy(Request $request, Laporan $laporan): JsonResponse
    {
        $user = $request->user();

        abort_unless(
            $user->role === 'admin' || $laporan->user_id === $user->id,
            403,
            'Anda tidak berhak menghapus laporan ini.'
        );

        if ($laporan->file_bukti) {
            Storage::disk('public')->delete($laporan->file_bukti);
        }
        $laporan->delete();

        return response()->json(['message' => 'Laporan berhasil dihapus.']);
    }

    private function format(Laporan $l, Request $request): array
    {
        $user = $request->user();

        return [
            'id' => $l->id,
            'sensor_id' => $l->sensor_id,
            'sensor' => $l->sensor?->nama_sensor,
            'lokasi' => $l->sensor?->lokasi_lahan,
            'pelapor' => $l->user?->name,
            'deskripsi_laporan' => $l->deskripsi_laporan,
            'nama_file' => $l->nama_file,
            'bukti_url' => $l->file_bukti ? '/storage/'.$l->file_bukti : null,
            'waktu' => $l->created_at?->format('d/m/Y H:i'),
            'bisa_ubah' => $l->user_id === $user->id,
            'bisa_hapus' => $user->role === 'admin' || $l->user_id === $user->id,
        ];
    }
}