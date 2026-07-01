import type { PropsWithChildren } from 'react';

import { AppLanguageSwitcher } from '@/widgets/app-language-switcher';

import styles from './public-layout.module.scss';

export function PublicLayout({ children }: PropsWithChildren) {
    return (
        <div className={styles.publicLayout}>
            <div className={styles.publicLayout__body}>
                <div className={styles.publicLayout__language}>
                    <AppLanguageSwitcher variant="compact" />
                </div>

                <main className={styles.publicLayout__content}>{children}</main>
            </div>
        </div>
    );
}
