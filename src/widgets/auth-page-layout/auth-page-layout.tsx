import Image from 'next/image';
import type { PropsWithChildren } from 'react';

import { AppLanguageSwitcher } from '@/widgets/app-language-switcher';

import styles from './auth-page-layout.module.scss';

export function AuthPageLayout({ children }: PropsWithChildren) {
    return (
        <main className={styles.authPageLayout}>
            <div className={styles.authPageLayout__body}>
                <div className={styles.authPageLayout__language}>
                    <AppLanguageSwitcher />
                </div>

                <Image
                    priority
                    alt=""
                    className={styles.authPageLayout__illustration}
                    height={496}
                    src="/images/auth/illustration.svg"
                    width={781}
                />

                <div className={styles.authPageLayout__content}>{children}</div>
            </div>
        </main>
    );
}
