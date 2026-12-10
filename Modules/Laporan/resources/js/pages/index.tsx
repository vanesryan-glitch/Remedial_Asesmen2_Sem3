import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { ErrorText, Spinner, fieldClass } from '@/components/agri-ui';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useRole } from '@/hooks/use-role';

type Sensor = { id: number; nama_sensor: string; lokasi_lahan: string };
type Laporan = {
    id: number;
    sensor_id: number;
    sensor: string | null;
    lokasi: string | null;
    pelapor: string | null;
    deskripsi_laporan: string;
    nama_file: string | null;
    bukti_url: string | null;
    waktu: string;
    bisa_ubah: boolean;
    bisa_hapus: boolean;
};
type Errors = Record<string, string>;

const xsrf = () => {
    const m = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
};

async function kirim(url: string, method: string, body?: FormData) {
    const res = await fetch(url, {
        method,
        body,
        credentials: 'same-origin',
        headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': xsrf(),
        },
    });
    const json = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, json };
}

export default function Index({ sensors }: { sensors: Sensor[] }) {
    const isPetani = useRole() === 'petani';

    const [laporans, setLaporans] = useState<Laporan[]>([]);
    const [loading, setLoading] = useState(true);
    const [sensorId, setSensorId] = useState('');
    const [deskripsi, setDeskripsi] = useState('');
    const [editId, setEditId] = useState<number | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [saving, setSaving] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        kirim('/laporan/data', 'GET').then(({ ok, json }) => {
            if (ok) setLaporans(json.data);
            setLoading(false);
        });
    }, []);

    const resetForm = () => {
        setSensorId('');
        setDeskripsi('');
        setEditId(null);
        setErrors({});
        if (fileRef.current) fileRef.current.value = '';
    };

    const mulaiEdit = (l: Laporan) => {
        setEditId(l.id);
        setSensorId(String(l.sensor_id));
        setDeskripsi(l.deskripsi_laporan);
        setErrors({});
        if (fileRef.current) fileRef.current.value = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});

        const fd = new FormData();
        fd.append('sensor_id', sensorId);
        fd.append('deskripsi_laporan', deskripsi);
        const file = fileRef.current?.files?.[0];
        if (file) fd.append('file_bukti', file);
        if (editId) fd.append('_method', 'PUT');

        const { ok, status, json } = await kirim(
            editId ? `/laporan/${editId}` : '/laporan',
            'POST',
            fd,
        );
        setSaving(false);

        if (status === 422) {
            const flat: Errors = {};
            Object.entries(json.errors ?? {}).forEach(([k, v]) => {
                flat[k] = (v as string[])[0];
            });
            setErrors(flat);
            return;
        }
        if (!ok) {
            toast.error(json.message ?? 'Terjadi kesalahan pada server.');
            return;
        }

        setLaporans((prev) =>
            editId ? prev.map((x) => (x.id === editId ? json.data : x)) : [json.data, ...prev],
        );
        toast.success(json.message);
        resetForm();
    };

    const hapus = async (l: Laporan) => {
        if (!confirm('Yakin ingin menghapus laporan ini?')) return;
        const { ok, json } = await kirim(`/laporan/${l.id}`, 'DELETE');
        if (ok) {
            setLaporans((prev) => prev.filter((x) => x.id !== l.id));
            if (editId === l.id) resetForm();
            toast.success(json.message);
        } else {
            toast.error(json.message ?? 'Gagal menghapus laporan.');
        }
    };

    return (
        <>
            <Head title="Laporan Sensor" />
            <div className="flex flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">
                    {isPetani ? 'Laporan Kondisi Sensor Saya' : 'Semua Laporan Sensor'}
                </h1>

                {isPetani && (
                    <Card className="max-w-2xl">
                        <CardHeader>
                            <CardTitle>{editId ? 'Ubah Laporan' : 'Kirim Laporan Baru'}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-1">
                                    <Label htmlFor="sensor_id">Sensor</Label>
                                    <select
                                        id="sensor_id"
                                        className={fieldClass}
                                        value={sensorId}
                                        onChange={(e) => setSensorId(e.target.value)}
                                    >
                                        <option value="">-- Pilih sensor --</option>
                                        {sensors.map((s) => (
                                            <option key={s.id} value={s.id}>
                                                {s.nama_sensor} ({s.lokasi_lahan})
                                            </option>
                                        ))}
                                    </select>
                                    <ErrorText message={errors.sensor_id} />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="deskripsi_laporan">Deskripsi Kondisi</Label>
                                    <textarea
                                        id="deskripsi_laporan"
                                        rows={3}
                                        className={fieldClass}
                                        value={deskripsi}
                                        onChange={(e) => setDeskripsi(e.target.value)}
                                        placeholder="Contoh: sensor rusak atau pembacaan tidak normal"
                                    />
                                    <ErrorText message={errors.deskripsi_laporan} />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="file_bukti">
                                        File Bukti (jpg/png/pdf, maks. 2 MB)
                                        {editId ? ' - kosongkan jika tidak diganti' : ''}
                                    </Label>
                                    <input
                                        id="file_bukti"
                                        ref={fileRef}
                                        type="file"
                                        accept=".jpg,.jpeg,.png,.pdf"
                                        className={fieldClass}
                                    />
                                    <ErrorText message={errors.file_bukti} />
                                </div>

                                <div className="flex gap-2">
                                    <Button type="submit" disabled={saving}>
                                        {saving && <Spinner />}
                                        {saving
                                            ? 'Memproses...'
                                            : editId
                                              ? 'Simpan Perubahan'
                                              : 'Kirim Laporan'}
                                    </Button>
                                    {editId && (
                                        <Button type="button" variant="outline" onClick={resetForm}>
                                            Batal
                                        </Button>
                                    )}
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <Card className="overflow-x-auto p-0">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-muted-foreground text-left text-xs uppercase">
                            <tr>
                                <th className="px-3 py-2">Waktu</th>
                                <th className="px-3 py-2">Sensor</th>
                                {!isPetani && <th className="px-3 py-2">Pelapor</th>}
                                <th className="px-3 py-2">Deskripsi</th>
                                <th className="px-3 py-2">Bukti</th>
                                <th className="px-3 py-2">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr className="border-t">
                                    <td colSpan={6} className="text-muted-foreground px-3 py-6 text-center">
                                        <span className="inline-flex items-center gap-2">
                                            <Spinner /> Memuat data...
                                        </span>
                                    </td>
                                </tr>
                            )}
                            {!loading && laporans.length === 0 && (
                                <tr className="border-t">
                                    <td colSpan={6} className="text-muted-foreground px-3 py-6 text-center">
                                        Belum ada laporan.
                                    </td>
                                </tr>
                            )}
                            {laporans.map((l) => (
                                <tr key={l.id} className="border-t">
                                    <td className="px-3 py-2 whitespace-nowrap">{l.waktu}</td>
                                    <td className="px-3 py-2">
                                        <div className="font-medium">{l.sensor}</div>
                                        <div className="text-muted-foreground text-xs">{l.lokasi}</div>
                                    </td>
                                    {!isPetani && <td className="px-3 py-2">{l.pelapor}</td>}
                                    <td className="max-w-xs px-3 py-2">{l.deskripsi_laporan}</td>
                                    <td className="px-3 py-2">
                                        {l.bukti_url ? (
                                            <a
                                                href={l.bukti_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-primary underline"
                                            >
                                                Lihat Bukti
                                            </a>
                                        ) : (
                                            <span className="text-muted-foreground">-</span>
                                        )}
                                    </td>
                                    <td className="px-3 py-2">
                                        <div className="flex gap-2">
                                            {l.bisa_ubah && (
                                                <Button size="sm" variant="outline" onClick={() => mulaiEdit(l)}>
                                                    Edit
                                                </Button>
                                            )}
                                            {l.bisa_hapus && (
                                                <Button size="sm" variant="destructive" onClick={() => hapus(l)}>
                                                    Hapus
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [{ title: 'Laporan', href: '/laporan' }],
};