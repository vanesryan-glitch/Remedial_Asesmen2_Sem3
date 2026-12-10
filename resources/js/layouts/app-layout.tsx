import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import type { BreadcrumbItem } from '@/types';

function TombolTema() {
    const [gelap, setGelap] = useState(false);

    useEffect(() => {
        setGelap(document.documentElement.classList.contains('dark'));
    }, []);

    const ganti = () => {
        const berikut = !gelap;
        const mode = berikut ? 'dark' : 'light';
        document.documentElement.classList.toggle('dark', berikut);
        try {
            localStorage.setItem('appearance', mode);
        } catch {
            // abaikan jika penyimpanan tidak tersedia
        }
        document.cookie = `appearance=${mode};path=/;max-age=31536000;SameSite=Lax`;
        setGelap(berikut);
    };

    return (
        <Button variant="outline" size="sm" onClick={ganti}>
            {gelap ? <Sun className="size-4" /> : <Moon className="size-4" />}
            {gelap ? 'Mode Terang' : 'Mode Gelap'}
        </Button>
    );
}

export default function AppLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs}>
            <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
                <p className="text-sm font-semibold sm:text-base">
                    AgriSense &ndash; Monitoring Sensor Pertanian Kabupaten Bandung
                </p>
                <TombolTema />
            </div>

            <div className="flex flex-1 flex-col">{children}</div>

            <footer className="text-muted-foreground border-t px-4 py-3 text-center text-xs">
                &copy; 2026 AgriSense &ndash; Dinas Pertanian Kabupaten Bandung
            </footer>
        </AppLayoutTemplate>
    );
}