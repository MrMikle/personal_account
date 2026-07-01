import styles from './certificate-list-skeleton.module.scss';

const DEFAULT_ITEMS = [
    'first',
    'second',
    'third',
    'fourth',
    'fifth',
    'sixth',
    'seventh',
    'eighth',
    'ninth',
    'tenth',
];

type CertificateListSkeletonProps = {
    items?: string[];
};

export function CertificateListSkeleton({ items = DEFAULT_ITEMS }: CertificateListSkeletonProps) {
    return (
        <div className={styles.certificateListSkeleton} aria-hidden="true">
            {items.map((item) => (
                <div key={item} className={styles.certificateListSkeleton__item}>
                    <div className={styles.certificateListSkeleton__text}>
                        <div className={styles.certificateListSkeleton__title} />
                        <div className={styles.certificateListSkeleton__meta} />
                        <div className={styles.certificateListSkeleton__metaShort} />
                    </div>

                    <div className={styles.certificateListSkeleton__downloads}>
                        <div className={styles.certificateListSkeleton__downloadButton} />
                        <div className={styles.certificateListSkeleton__downloadButton} />
                    </div>

                    <div className={styles.certificateListSkeleton__status} />
                </div>
            ))}
        </div>
    );
}
