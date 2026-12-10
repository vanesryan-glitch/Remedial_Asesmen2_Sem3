import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { ErrorText, Spinner, fieldClass } from '@/components/agri-ui';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export type SensorData = {
    id: number;
    nama_sensor: string;
    jenis_sensor: string;
    lokasi_lahan: string;
    deskripsi: string | null;
    ambang_batas: number | null;
};

export default function SensorForm({
    sensor,
    jenisOptions,
}: {
    sensor?: SensorData;
    jenisOptions: string[];
}) {
    const { data, setData, post, put, processing, errors } = useForm({
        nama_sensor: sensor?.nama_sensor ?? '',
        jenis_sensor: sensor?.jenis_sensor ?? '',
        lokasi_lahan: sensor?.lokasi_lahan ?? '',
        deskripsi: sensor?.deskripsi ?? '',
        ambang_batas: sensor?.ambang_batas?.toString() ?? '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (sensor) {
            put(`/sensor/${sensor.id}`, {
                onSuccess: () => toast.success('Data sensor berhasil diperbarui.'),
            });
        } else {
            post('/sensor', {
                onSuccess: () => toast.success('Data sensor berhasil ditambahkan.'),
            });
        }
    };

    return (
        <Card className="max-w-2xl">
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-1">
                        <Label htmlFor="nama_sensor">Nama Sensor</Label>
                        <Input
                            id="nama_sensor"
                            value={data.nama_sensor}
                            onChange={(e) => setData('nama_sensor', e.target.value)}
                        />
                        <ErrorText message={errors.nama_sensor} />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="jenis_sensor">Jenis Sensor</Label>
                        <select
                            id="jenis_sensor"
                            className={fieldClass}
                            value={data.jenis_sensor}
                            onChange={(e) => setData('jenis_sensor', e.target.value)}
                        >
                            <option value="">-- Pilih jenis sensor --</option>
                            {jenisOptions.map((j) => (
                                <option key={j} value={j}>
                                    {j}
                                </option>
                            ))}
                        </select>
                        <ErrorText message={errors.jenis_sensor} />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="lokasi_lahan">Lokasi Lahan</Label>
                        <Input
                            id="lokasi_lahan"
                            value={data.lokasi_lahan}
                            onChange={(e) => setData('lokasi_lahan', e.target.value)}
                        />
                        <ErrorText message={errors.lokasi_lahan} />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="ambang_batas">Ambang Batas (angka)</Label>
                        <Input
                            id="ambang_batas"
                            inputMode="numeric"
                            value={data.ambang_batas}
                            onChange={(e) => setData('ambang_batas', e.target.value)}
                        />
                        <ErrorText message={errors.ambang_batas} />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="deskripsi">Deskripsi</Label>
                        <textarea
                            id="deskripsi"
                            rows={3}
                            className={fieldClass}
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                        />
                        <ErrorText message={errors.deskripsi} />
                    </div>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner />}
                            {processing ? 'Menyimpan...' : 'Simpan'}
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/sensor">Batal</Link>
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}