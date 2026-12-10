import { usePage } from '@inertiajs/react';

export type Role = 'admin' | 'petani';

export function useRole(): Role | undefined {
    const { auth } = usePage().props as unknown as {
        auth?: { user?: { role?: Role } };
    };

    return auth?.user?.role;
}