'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

type LogoutButtonProps = {
    ariaLabel: string;
    children: ReactNode;
    className?: string;
    errorMessage: string;
    successMessage: string;
    onBeforeRedirect?: () => void;
};

export function LogoutButton({
    ariaLabel,
    children,
    className,
    errorMessage,
    successMessage,
    onBeforeRedirect,
}: LogoutButtonProps) {
    const router = useRouter();
    const { authGateway, authSessionStore, currentUserStore } = useDependencies();
    const { showToast } = useToast();

    const [isLoggingOut, setIsLoggingOut] = useState(false);

    async function handleLogout() {
        if (isLoggingOut) {
            return;
        }

        setIsLoggingOut(true);

        try {
            await authGateway.logout();

            showToast({
                type: 'success',
                message: successMessage,
            });
        } catch {
            showToast({
                type: 'error',
                message: errorMessage,
            });
        } finally {
            onBeforeRedirect?.();

            currentUserStore.clear();
            authSessionStore.clear();

            router.replace('/login');
            router.refresh();
        }
    }

    return (
        <button
            aria-busy={isLoggingOut}
            aria-label={ariaLabel}
            className={className}
            disabled={isLoggingOut}
            type="button"
            onClick={handleLogout}
        >
            {children}
        </button>
    );
}
