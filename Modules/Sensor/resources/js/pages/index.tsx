import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useRole } from '@/hooks/use-role';

type Sensor = {
    id: number;
    nama_sensor: string;
    jenis_sensor: string;
    lokasi_lahan: string;
    ambang_batas: number | null;
};
type PageLink = { url: string | null; label: string; active: boolean };
type Props = {
    sensors: {
        data: Sensor[];
        links: PageLink[];
        from: number | null;
        total: number;
    };
    filters: { search: string };
};

export default function Index({ sensors, filters }: Props) {
    const isAdmin = useRole() === 'admin';
    const [search, setSearch] = useState(filters.search ?? '');

    const cari = (e: FormEvent) => {
        e.preventDefault();
        router.get('/sensor', { search }, { preserveState: true, replace: true });
    };

    const hapus = (s: Sensor) => {
        if (!confirm(`Hapus sensor "${s.nama_sensor}"? Laporan terkait juga akan terhapus.`)) {
            return;
        }
        router.delete(`/sensor/${s.id}`, {
            preserveScroll: true,
            onSuccess: () => toast.success('Data sensor berhasil dihapus.'),
        });
    };

    return (
        <>
            <Head title="Data Sensor" />
            <div className="flex flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Data Sensor</h1>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <form onSubmit={cari} className="flex gap-2">
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama, jenis, atau lokasi..."
                            className="sm:w-72"
                        />
                        <Button type="submit">Cari</Button>
                    </form>
                    {isAdmin && (
                        <Button asChild>
                            <Link href="/sensor/create">+ Tambah Sensor</Link>
                        </Button>
                    )}
                </div>

                <Card className="overflow-x-auto p-0">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-muted-foreground text-left text-xs uppercase">
                            <tr>
                                <th className="px-3 py-2">No</th>
                                <th className="px-3 py-2">Nama Sensor</th>
                                <th className="px-3 py-2">Jenis</th>
                                <th className="px-3 py-2">Lokasi Lahan</th>
                                <th className="px-3 py-2">Ambang Batas</th>
                                {isAdmin && <th className="px-3 py-2">Aksi</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {sensors.data.length === 0 && (
                                <tr className="border-t">
                                    <td
                                        colSpan={isAdmin ? 6 : 5}
                                        className="text-muted-foreground px-3 py-6 text-center"
                                    >
                                        Data sensor tidak ditemukan.
                                    </td>
                                </tr>
                            )}
                            {sensors.data.map((s, i) => (
                                <tr key={s.id} className="border-t">
                                    <td className="px-3 py-2">{(sensors.from ?? 1) + i}</td>
                                    <td className="px-3 py-2 font-medium">{s.nama_sensor}</td>
                                    <td className="px-3 py-2">{s.jenis_sensor}</td>
                                    <td className="px-3 py-2">{s.lokasi_lahan}</td>
                                    <td className="px-3 py-2">{s.ambang_batas ?? '-'}</td>
                                    {isAdmin && (
                                        <td className="px-3 py-2">
                                            <div className="flex gap-2">
                                                <Button asChild size="sm" variant="outline">
                                                    <Link href={`/sensor/${s.id}/edit`}>Edit</Link>
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => hapus(s)}
                                                >
                                                    Hapus
                                                </Button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-muted-foreground text-sm">Total {sensors.total} sensor</p>
                    {sensors.links.length > 3 && (
                        <div className="flex flex-wrap gap-1">
                            {sensors.links.map((l, i) =>
                                l.url ? (
                                    <Link
                                        key={i}
                                        href={l.url}
                                        preserveScroll
                                        className={`rounded border px-3 py-1 text-sm ${
                                            l.active
                                                ? 'bg-primary text-primary-foreground border-primary'
                                                : 'hover:bg-muted'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: l.label }}
                                    />
                                ) : (
                                    <span
                                        key={i}
                                        className="text-muted-foreground rounded border px-3 py-1 text-sm opacity-50"
                                        dangerouslySetInnerHTML={{ __html: l.label }}
                                    />
                                ),
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [{ title: 'Data Sensor', href: '/sensor' }],
};