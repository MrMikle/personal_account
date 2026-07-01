import { CertificateListSkeleton } from '../certificate-list-skeleton';

import styles from './certificates-card-skeleton.module.scss';

export function CertificatesCardSkeleton() {
    return (
        <div className={styles.certificatesCardSkeleton} aria-hidden="true">
            <div className={styles.certificatesCardSkeleton__tabs}>
                <div className={styles.certificatesCardSkeleton__tab}>
                    <div className={styles.certificatesCardSkeleton__tabTitle} />
                    <div className={styles.certificatesCardSkeleton__tabMeta} />
                </div>

                <div className={styles.certificatesCardSkeleton__tab}>
                    <div className={styles.certificatesCardSkeleton__tabTitle} />
                    <div className={styles.certificatesCardSkeleton__tabMeta} />
                </div>
            </div>

            <div className={styles.certificatesCardSkeleton__details}>
                <div className={styles.certificatesCardSkeleton__detailsRow}>
                    <div className={styles.certificatesCardSkeleton__field}>
                        <div className={styles.certificatesCardSkeleton__fieldLabel} />
                        <div className={styles.certificatesCardSkeleton__fieldValue} />
                    </div>

                    <div className={styles.certificatesCardSkeleton__field}>
                        <div className={styles.certificatesCardSkeleton__fieldLabel} />
                        <div className={styles.certificatesCardSkeleton__fieldValue} />
                    </div>
                </div>

                <div className={styles.certificatesCardSkeleton__detailsRow}>
                    <div className={styles.certificatesCardSkeleton__field}>
                        <div className={styles.certificatesCardSkeleton__fieldLabel} />
                        <div className={styles.certificatesCardSkeleton__fieldValueWide} />
                    </div>
                </div>

                <div className={styles.certificatesCardSkeleton__detailsRow}>
                    <div className={styles.certificatesCardSkeleton__field}>
                        <div className={styles.certificatesCardSkeleton__fieldLabel} />
                        <div className={styles.certificatesCardSkeleton__fieldValue} />
                    </div>

                    <div className={styles.certificatesCardSkeleton__field}>
                        <div className={styles.certificatesCardSkeleton__fieldLabel} />
                        <div className={styles.certificatesCardSkeleton__fieldValue} />
                    </div>
                </div>
            </div>

            <div className={styles.certificatesCardSkeleton__form}>
                <div className={styles.certificatesCardSkeleton__formTitle} />

                <div className={styles.certificatesCardSkeleton__formRow}>
                    <div className={styles.certificatesCardSkeleton__select} />
                    <div className={styles.certificatesCardSkeleton__select} />
                    <div className={styles.certificatesCardSkeleton__button} />
                </div>
            </div>

            <div className={styles.certificatesCardSkeleton__list}>
                <CertificateListSkeleton />
            </div>
        </div>
    );
}
