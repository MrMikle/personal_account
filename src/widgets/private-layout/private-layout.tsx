import type { ReactNode } from 'react';

import { PrivateLayoutShell } from './private-layout-shell';

type PrivateLayoutProps = {
    children: ReactNode;
};

export function PrivateLayout({ children }: PrivateLayoutProps) {
    return <PrivateLayoutShell>{children}</PrivateLayoutShell>;
}
