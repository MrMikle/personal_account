import type { ReactNode } from 'react';

import { requireAdmin } from '@/app/_lib/auth-route-guards';

type AdminRouteLayoutProps = {
    children: ReactNode;
};

export default async function AdminRouteLayout({ children }: AdminRouteLayoutProps) {
    await requireAdmin();

    return children;
}
