<?php

namespace Modules\Laporan\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LaporanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'sensor_id' => ['required', 'exists:sensors,id'],
            'deskripsi_laporan' => ['required', 'string', 'min:5'],
            'file_bukti' => ['nullable', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'sensor_id.required' => 'Sensor wajib dipilih.',
            'sensor_id.exists' => 'Sensor yang dipilih tidak ditemukan.',
            'deskripsi_laporan.required' => 'Deskripsi kondisi wajib diisi.',
            'deskripsi_laporan.min' => 'Deskripsi minimal 5 karakter.',
            'file_bukti.mimes' => 'File bukti harus berformat jpg, png, atau pdf.',
            'file_bukti.max' => 'Ukuran file bukti maksimal 2 MB.',
            'file_bukti.uploaded' => 'File gagal diunggah. Pastikan ukurannya maksimal 2 MB.',
        ];
    }
}