'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

import styles from './error-page.module.scss';

type ErrorPageStatus = '403' | '404' | '500' | '503';

type ErrorPageProps = {
    statusCode: ErrorPageStatus;
};

export function ErrorPage({ statusCode }: ErrorPageProps) {
    const t = useTranslations('Errors');

    return (
        <main className={styles.errorPage}>
            <div
                className={`${styles.errorPage__decorLine} ${styles['errorPage__decorLine--top']}`}
                aria-hidden="true"
            />

            <div
                className={`${styles.errorPage__decorLine} ${styles['errorPage__decorLine--bottom']}`}
                aria-hidden="true"
            />

            <section className={styles.errorPage__content}>
                <p className={styles.errorPage__status}>{statusCode}</p>

                <div className={styles.errorPage__summary}>
                    <div className={styles.errorPage__titles}>
                        <p className={styles.errorPage__title}>{t(`${statusCode}.englishTitle`)}</p>

                        <p className={styles.errorPage__title}>{t(`${statusCode}.russianTitle`)}</p>
                    </div>

                    <Link className={styles.errorPage__button} href="/profile">
                        {t('home')}
                    </Link>
                </div>

                <div className={styles.errorPage__details}>
                    <p className={styles.errorPage__detailsTitle}>{t('whatHappened')}</p>

                    <p className={styles.errorPage__description}>
                        {t(`${statusCode}.description`)}
                    </p>

                    {statusCode === '500' && (
                        <p className={styles.errorPage__supportText}>{t('support')}</p>
                    )}
                </div>
            </section>
        </main>
    );
}
