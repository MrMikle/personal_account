import type { ReactNode } from 'react';

import { PrivateLayout } from '@/widgets/private-layout';

import { requireAuth } from '../_lib/auth-route-guards';

type PrivateRouteLayoutProps = {
    children: ReactNode;
};

export default async function PrivateRouteLayout({ children }: PrivateRouteLayoutProps) {
    await requireAuth();

    return <PrivateLayout>{children}</PrivateLayout>;
}
