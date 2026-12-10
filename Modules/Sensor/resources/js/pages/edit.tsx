import { Head } from '@inertiajs/react';
import SensorForm from '../components/sensor-form';
import type { SensorData } from '../components/sensor-form';

export default function Edit({
    sensor,
    jenisOptions,
}: {
    sensor: SensorData;
    jenisOptions: string[];
}) {
    return (
        <>
            <Head title="Ubah Sensor" />
            <div className="p-4">
                <h1 className="mb-4 text-xl font-semibold">Ubah Sensor</h1>
                <SensorForm sensor={sensor} jenisOptions={jenisOptions} />
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        { title: 'Data Sensor', href: '/sensor' },
        { title: 'Ubah', href: '#' },
    ],
};