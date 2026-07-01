'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { AppLanguageSwitcher } from '@/widgets/app-language-switcher';
import { AppSidebar } from '@/widgets/app-sidebar';
import { usePersistentSidebarState } from '@/widgets/app-sidebar/model/use-persistent-sidebar-state';

import styles from './private-layout.module.scss';

type PrivateLayoutShellProps = {
    children: ReactNode;
};

export function PrivateLayoutShell({ children }: PrivateLayoutShellProps) {
    const { isSidebarExpanded, setIsSidebarExpanded } = usePersistentSidebarState();
    const t = useTranslations('Sidebar');

    const layoutClassName = [
        styles.privateLayout,
        isSidebarExpanded ? styles['privateLayout--sidebarExpanded'] : null,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={layoutClassName}>
            <AppSidebar isExpanded={isSidebarExpanded} onExpandedChange={setIsSidebarExpanded} />

            {isSidebarExpanded && (
                <button
                    aria-label={t('collapse')}
                    className={styles.privateLayout__sidebarOverlay}
                    type="button"
                    onClick={() => setIsSidebarExpanded(false)}
                />
            )}

            <div className={styles.privateLayout__body}>
                <button
                    aria-label={t('openMenu')}
                    className={styles.privateLayout__sidebarButton}
                    type="button"
                    onClick={() => setIsSidebarExpanded(true)}
                >
                    <span className={styles.privateLayout__sidebarButtonIcon} aria-hidden="true" />
                </button>

                <div className={styles.privateLayout__language}>
                    <AppLanguageSwitcher variant="compact" />
                </div>

                <main className={styles.privateLayout__content}>{children}</main>
            </div>
        </div>
    );
}
