import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Halaman aplikasi utama dan halaman milik modul HMVC (Modules/*/resources/js/pages)
const appPages = import.meta.glob('./pages/**/*.tsx');
const modulePages = import.meta.glob(
    '../../Modules/*/resources/js/pages/**/*.tsx',
);

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    // Contoh: Inertia::render('Sensor::index') memuat
    // Modules/Sensor/resources/js/pages/index.tsx
    resolve: async (name) => {
        if (name.includes('::')) {
            const [modul, halaman] = name.split('::');
            const muat =
                modulePages[
                    `../../Modules/${modul}/resources/js/pages/${halaman}.tsx`
                ];
            if (!muat) {
                throw new Error(`Halaman modul tidak ditemukan: ${name}`);
            }
            return (await muat()) as never;
        }

        const muat = appPages[`./pages/${name}.tsx`];
        if (!muat) {
            throw new Error(`Halaman tidak ditemukan: ${name}`);
        }
        return (await muat()) as never;
    },
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();