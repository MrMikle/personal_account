'use client';

import {
    createContext,
    type ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { useTranslations } from 'next-intl';

import styles from './toast-provider.module.scss';

export type ToastType = 'info' | 'success' | 'warning' | 'error';

type Toast = {
    id: string;
    message: string;
    title?: string;
    type: ToastType;
    duration?: number | null;
};

type ShowToastOptions = {
    message: string;
    title?: string;
    type: ToastType;
    duration?: number | null;
};

type ToastContextValue = {
    dismissToast: (id: string) => void;
    showToast: (options: ShowToastOptions) => string;
};

type ToastProviderProps = {
    children: ReactNode;
};

type ToastCardProps = {
    closeLabel: string;
    toast: Toast;
    title: string;
    onClose: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const DEFAULT_TOAST_DURATION = 5000;

let toastIdCounter = 0;

function createToastId() {
    toastIdCounter += 1;

    return `toast-${Date.now()}-${toastIdCounter}`;
}

function ToastCard({ closeLabel, toast, title, onClose }: ToastCardProps) {
    useEffect(() => {
        if (toast.duration === null) {
            return;
        }

        const timeoutId = window.setTimeout(
            () => onClose(toast.id),
            toast.duration ?? DEFAULT_TOAST_DURATION,
        );

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [onClose, toast.duration, toast.id]);

    const classNames = [styles.toast, styles[`toast--${toast.type}`]].join(' ');

    return (
        <article className={classNames} role="status">
            <div className={styles.toast__header}>
                <div className={styles.toast__headerContent}>
                    <div className={styles.toast__titleGroup}>
                        <span className={styles.toast__icon} aria-hidden="true" />

                        <p className={styles.toast__title}>{toast.title ?? title}</p>
                    </div>

                    <button
                        aria-label={closeLabel}
                        className={styles.toast__closeButton}
                        type="button"
                        onClick={() => onClose(toast.id)}
                    >
                        <span className={styles.toast__closeIcon} aria-hidden="true" />
                    </button>
                </div>
            </div>

            <div className={styles.toast__body}>
                <p className={styles.toast__message}>{toast.message}</p>
            </div>
        </article>
    );
}

export function ToastProvider({ children }: ToastProviderProps) {
    const [toasts, setToasts] = useState<Toast[]>([]);
    const t = useTranslations('Toasts');

    const dismissToast = useCallback((id: string) => {
        setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
    }, []);

    const showToast = useCallback((options: ShowToastOptions) => {
        const id = createToastId();

        setToasts((currentToasts) => [
            ...currentToasts,
            {
                id,
                ...options,
            },
        ]);

        return id;
    }, []);

    const titles: Record<ToastType, string> = {
        info: t('info'),
        success: t('success'),
        warning: t('warning'),
        error: t('error'),
    };

    const value = useMemo(
        () => ({
            dismissToast,
            showToast,
        }),
        [dismissToast, showToast],
    );

    return (
        <ToastContext.Provider value={value}>
            {children}

            <div className={styles.toastViewport} aria-live="polite" aria-atomic="false">
                {toasts.map((toast) => (
                    <ToastCard
                        key={toast.id}
                        closeLabel={t('close')}
                        title={titles[toast.type]}
                        toast={toast}
                        onClose={dismissToast}
                    />
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error('useToast must be used inside ToastProvider');
    }

    return context;
}
