import { Head, Link, usePage } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { useRole } from '@/hooks/use-role';
import { dashboard } from '@/routes';

type Props = { jumlahSensor: number; jumlahLaporan: number };

export default function Dashboard({ jumlahSensor, jumlahLaporan }: Props) {
    const role = useRole();
    const { auth } = usePage().props as unknown as {
        auth: { user: { name: string } };
    };
    const admin = role === 'admin';

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-4 p-4">
                <div className="space-y-1">
                    <h1 className="text-xl font-semibold">
                        {admin ? 'Dashboard Admin' : 'Dashboard Petani'}
                    </h1>
                    <p className="text-muted-foreground flex items-center gap-2 text-sm">
                        Selamat datang, {auth.user.name}
                        <Badge variant="secondary">{role}</Badge>
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardDescription>
                                {admin ? 'Jumlah Sensor Terdaftar' : 'Sensor Tersedia'}
                            </CardDescription>
                            <CardTitle className="text-4xl">{jumlahSensor}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Button asChild variant="outline" size="sm">
                                <Link href="/sensor">
                                    {admin ? 'Kelola Sensor' : 'Lihat Sensor'}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardDescription>
                                {admin ? 'Jumlah Laporan Masuk' : 'Laporan Saya'}
                            </CardDescription>
                            <CardTitle className="text-4xl">{jumlahLaporan}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Button asChild variant="outline" size="sm">
                                <Link href="/laporan">
                                    {admin ? 'Lihat Semua Laporan' : 'Kirim / Kelola Laporan'}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};