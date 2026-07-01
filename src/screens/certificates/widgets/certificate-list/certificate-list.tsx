'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

import { DownloadCertificateFiles } from '@/features/certificates/download-certificate-files';

import { type Certificate, CertificateStatus, CertificateUserType } from '@/domain/certificate';

import { formatDateTime, getCertificateStatusView } from '../../model/certificates-page.helpers';
import { CertificateListSkeleton } from '../certificate-list-skeleton';

import styles from './certificate-list.module.scss';

const CERTIFICATES_VISIBLE_STEP = 10;

type CertificateListProps = {
    certificates: Certificate[];
    isLoading: boolean;
};

export function CertificateList({ certificates, isLoading }: CertificateListProps) {
    const t = useTranslations('Certificates');
    const locale = useLocale();

    const [visibleCount, setVisibleCount] = useState(CERTIFICATES_VISIBLE_STEP);

    if (isLoading) {
        return (
            <section className={styles.certificateList} aria-busy="true">
                <CertificateListSkeleton />
            </section>
        );
    }

    if (certificates.length === 0) {
        return (
            <section className={styles.certificateList}>
                <p className={styles.certificateList__message}>{t('certificatesEmpty')}</p>
            </section>
        );
    }

    const sortedCertificates = [...certificates].reverse();
    const visibleCertificates = sortedCertificates.slice(0, visibleCount);
    const hasMoreCertificates = visibleCount < sortedCertificates.length;

    return (
        <section className={styles.certificateList}>
            <div className={styles.certificateList__items}>
                {visibleCertificates.map((certificate) => {
                    const statusView = getCertificateStatusView(certificate);

                    const certificateType =
                        certificate.userType === CertificateUserType.Employee
                            ? (certificate.staffTypeInfo?.displayName ?? '—')
                            : (certificate.typeInfo?.displayName ?? '—');

                    const receiveType = certificate.receiveTypeInfo.displayName ?? '—';
                    const formedDate = formatDateTime(certificate.dateOfForming, locale);
                    const shouldShowFormedDate = certificate.status === CertificateStatus.Finished;

                    return (
                        <div key={certificate.id} className={styles.certificateList__item}>
                            <div className={styles.certificateList__text}>
                                <p className={styles.certificateList__title}>
                                    {t('certificateFrom', {
                                        date: formedDate,
                                    })}
                                </p>

                                <p className={styles.certificateList__description}>
                                    {t('certificateTypeValue', {
                                        value: certificateType,
                                    })}
                                </p>

                                {shouldShowFormedDate && (
                                    <p className={styles.certificateList__description}>
                                        {t('certificateFormedAtValue', {
                                            value: formedDate,
                                        })}
                                    </p>
                                )}

                                <p className={styles.certificateList__description}>
                                    {t('receiveTypeValue', {
                                        value: receiveType,
                                    })}
                                </p>
                            </div>

                            <div className={styles.certificateList__downloads}>
                                <DownloadCertificateFiles certificate={certificate} />
                            </div>

                            <span
                                className={[
                                    styles.certificateList__status,
                                    styles[`certificateList__status--${statusView}`],
                                ].join(' ')}
                            >
                                {t(`statuses.${statusView}`)}
                            </span>
                        </div>
                    );
                })}
            </div>

            {hasMoreCertificates && (
                <button
                    className={styles.certificateList__showMoreButton}
                    type="button"
                    onClick={() =>
                        setVisibleCount((currentValue) => currentValue + CERTIFICATES_VISIBLE_STEP)
                    }
                >
                    {t('showMore')}
                </button>
            )}
        </section>
    );
}
