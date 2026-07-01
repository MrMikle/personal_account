import styles from './useful-services-page-skeleton.module.scss';

const SKELETON_CARDS_COUNT = 3;

function UsefulServiceCardSkeleton() {
    return (
        <article className={styles.usefulServicesPageSkeleton__card}>
            <div className={styles.usefulServicesPageSkeleton__title} />

            <div className={styles.usefulServicesPageSkeleton__logo} />

            <div className={styles.usefulServicesPageSkeleton__content}>
                <div className={styles.usefulServicesPageSkeleton__description}>
                    <div className={styles.usefulServicesPageSkeleton__line} />
                    <div className={styles.usefulServicesPageSkeleton__line} />
                    <div
                        className={`${styles.usefulServicesPageSkeleton__line} ${styles['usefulServicesPageSkeleton__line--short']}`}
                    />
                </div>

                <div className={styles.usefulServicesPageSkeleton__terms}>
                    <div className={styles.usefulServicesPageSkeleton__termsTitle} />
                    <div className={styles.usefulServicesPageSkeleton__line} />
                    <div
                        className={`${styles.usefulServicesPageSkeleton__line} ${styles['usefulServicesPageSkeleton__line--medium']}`}
                    />
                </div>
            </div>

            <div className={styles.usefulServicesPageSkeleton__button} />
        </article>
    );
}

export function UsefulServicesPageSkeleton() {
    return (
        <div className={styles.usefulServicesPageSkeleton} aria-hidden="true">
            <div className={styles.usefulServicesPageSkeleton__list}>
                {Array.from({ length: SKELETON_CARDS_COUNT }).map((_, index) => (
                    <UsefulServiceCardSkeleton key={index} />
                ))}
            </div>

            <div className={styles.usefulServicesPageSkeleton__pagination}>
                <div className={styles.usefulServicesPageSkeleton__paginationArrow} />

                <div className={styles.usefulServicesPageSkeleton__paginationPages}>
                    <div className={styles.usefulServicesPageSkeleton__paginationPage} />
                    <div className={styles.usefulServicesPageSkeleton__paginationPage} />
                    <div className={styles.usefulServicesPageSkeleton__paginationPage} />
                    <div className={styles.usefulServicesPageSkeleton__paginationPage} />
                    <div className={styles.usefulServicesPageSkeleton__paginationPage} />
                </div>

                <div className={styles.usefulServicesPageSkeleton__paginationArrow} />
            </div>
        </div>
    );
}
