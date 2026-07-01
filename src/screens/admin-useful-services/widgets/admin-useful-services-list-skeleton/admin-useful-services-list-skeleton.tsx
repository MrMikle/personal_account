import styles from './admin-useful-services-list-skeleton.module.scss';

const SKELETON_ITEMS = ['first', 'second', 'third', 'fourth'];
const SKELETON_PAGES = ['previous', 'first', 'second', 'third', 'next'];

export function AdminUsefulServicesListSkeleton() {
    return (
        <div className={styles.adminUsefulServicesListSkeleton} aria-hidden="true">
            <div className={styles.adminUsefulServicesListSkeleton__list}>
                {SKELETON_ITEMS.map((item) => (
                    <article key={item} className={styles.adminUsefulServicesListSkeleton__item}>
                        <div className={styles.adminUsefulServicesListSkeleton__logo} />

                        <div className={styles.adminUsefulServicesListSkeleton__content}>
                            <div className={styles.adminUsefulServicesListSkeleton__title} />

                            <div className={styles.adminUsefulServicesListSkeleton__summary}>
                                <div className={styles.adminUsefulServicesListSkeleton__field}>
                                    <div
                                        className={styles.adminUsefulServicesListSkeleton__label}
                                    />
                                    <div
                                        className={styles.adminUsefulServicesListSkeleton__value}
                                    />
                                </div>

                                <div className={styles.adminUsefulServicesListSkeleton__field}>
                                    <div
                                        className={styles.adminUsefulServicesListSkeleton__label}
                                    />
                                    <div
                                        className={
                                            styles.adminUsefulServicesListSkeleton__valueShort
                                        }
                                    />
                                </div>
                            </div>

                            <div className={styles.adminUsefulServicesListSkeleton__toggle} />
                        </div>

                        <div className={styles.adminUsefulServicesListSkeleton__actions}>
                            <div className={styles.adminUsefulServicesListSkeleton__icon} />
                            <div className={styles.adminUsefulServicesListSkeleton__icon} />
                        </div>
                    </article>
                ))}
            </div>

            <div className={styles.adminUsefulServicesListSkeleton__pagination}>
                {SKELETON_PAGES.map((item) => (
                    <div
                        key={item}
                        className={styles.adminUsefulServicesListSkeleton__paginationItem}
                    />
                ))}
            </div>
        </div>
    );
}
