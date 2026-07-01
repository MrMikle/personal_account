import styles from './profile-page-skeleton.module.scss';

const PROFILE_INFO_ROWS_COUNT = 4;
const PROFILE_CONTACT_ROWS_COUNT = 4;
const PROFILE_FIELD_ROWS_COUNT = 5;

function SkeletonInfoCard({ rowsCount }: { rowsCount: number }) {
    return (
        <div className={styles.profilePageSkeleton__card}>
            <div className={styles.profilePageSkeleton__cardTitle} />

            <div className={styles.profilePageSkeleton__rows}>
                {Array.from({ length: rowsCount }).map((_, index) => (
                    <div key={index} className={styles.profilePageSkeleton__row}>
                        <div className={styles.profilePageSkeleton__label} />
                        <div className={styles.profilePageSkeleton__value} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ProfilePageSkeleton() {
    return (
        <div className={styles.profilePageSkeleton} aria-hidden="true">
            <div
                className={`${styles.profilePageSkeleton__name} ${styles['profilePageSkeleton__name--mobile']}`}
            />

            <div className={styles.profilePageSkeleton__layout}>
                <div className={styles.profilePageSkeleton__summary}>
                    <div className={styles.profilePageSkeleton__avatar} />

                    <SkeletonInfoCard rowsCount={PROFILE_INFO_ROWS_COUNT} />

                    <SkeletonInfoCard rowsCount={PROFILE_CONTACT_ROWS_COUNT} />
                </div>

                <div className={styles.profilePageSkeleton__main}>
                    <div
                        className={`${styles.profilePageSkeleton__name} ${styles['profilePageSkeleton__name--desktop']}`}
                    />

                    <div className={styles.profilePageSkeleton__details}>
                        <div className={styles.profilePageSkeleton__tabs}>
                            <div className={styles.profilePageSkeleton__tab} />
                            <div className={styles.profilePageSkeleton__tab} />
                        </div>

                        <div className={styles.profilePageSkeleton__detailsContent}>
                            <div className={styles.profilePageSkeleton__sectionHeader}>
                                <div className={styles.profilePageSkeleton__sectionTitle} />
                                <div className={styles.profilePageSkeleton__sectionStatus} />
                                <div className={styles.profilePageSkeleton__chevron} />
                            </div>

                            <div className={styles.profilePageSkeleton__fieldRows}>
                                {Array.from({ length: PROFILE_FIELD_ROWS_COUNT }).map(
                                    (_, index) => (
                                        <div
                                            key={index}
                                            className={styles.profilePageSkeleton__fieldRow}
                                        >
                                            <div className={styles.profilePageSkeleton__fieldItem}>
                                                <div
                                                    className={styles.profilePageSkeleton__label}
                                                />
                                                <div
                                                    className={styles.profilePageSkeleton__value}
                                                />
                                            </div>

                                            <div className={styles.profilePageSkeleton__fieldItem}>
                                                <div
                                                    className={styles.profilePageSkeleton__label}
                                                />
                                                <div
                                                    className={styles.profilePageSkeleton__value}
                                                />
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
