import { Head } from '@inertiajs/react';
import SensorForm from '../components/sensor-form';

export default function Create({ jenisOptions }: { jenisOptions: string[] }) {
    return (
        <>
            <Head title="Tambah Sensor" />
            <div className="p-4">
                <h1 className="mb-4 text-xl font-semibold">Tambah Sensor</h1>
                <SensorForm jenisOptions={jenisOptions} />
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        { title: 'Data Sensor', href: '/sensor' },
        { title: 'Tambah', href: '/sensor/create' },
    ],
};