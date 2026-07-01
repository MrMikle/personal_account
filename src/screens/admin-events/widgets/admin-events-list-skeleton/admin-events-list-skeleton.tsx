import styles from './admin-events-list-skeleton.module.scss';

const SKELETON_ITEMS = ['first', 'second', 'third', 'fourth', 'fifth'];
const SKELETON_PAGES = ['previous', 'first', 'second', 'third', 'fourth', 'fifth', 'next'];

export function AdminEventsListSkeleton() {
    return (
        <div className={styles.adminEventsListSkeleton} aria-hidden="true">
            <div className={styles.adminEventsListSkeleton__list}>
                {SKELETON_ITEMS.map((item) => (
                    <article key={item} className={styles.adminEventsListSkeleton__item}>
                        <div className={styles.adminEventsListSkeleton__picture} />

                        <div className={styles.adminEventsListSkeleton__content}>
                            <div className={styles.adminEventsListSkeleton__headerBlock}>
                                <div className={styles.adminEventsListSkeleton__header}>
                                    <div className={styles.adminEventsListSkeleton__title} />

                                    <div className={styles.adminEventsListSkeleton__actions}>
                                        <div
                                            className={styles.adminEventsListSkeleton__actionIcon}
                                        />
                                        <div
                                            className={styles.adminEventsListSkeleton__actionIcon}
                                        />
                                    </div>
                                </div>

                                <div className={styles.adminEventsListSkeleton__badge} />
                            </div>

                            <div className={styles.adminEventsListSkeleton__meta}>
                                <div className={styles.adminEventsListSkeleton__field}>
                                    <div className={styles.adminEventsListSkeleton__label} />
                                    <div className={styles.adminEventsListSkeleton__value} />
                                </div>

                                <div className={styles.adminEventsListSkeleton__field}>
                                    <div className={styles.adminEventsListSkeleton__label} />
                                    <div className={styles.adminEventsListSkeleton__value} />
                                </div>
                            </div>

                            <div className={styles.adminEventsListSkeleton__meta}>
                                <div className={styles.adminEventsListSkeleton__field}>
                                    <div className={styles.adminEventsListSkeleton__label} />
                                    <div className={styles.adminEventsListSkeleton__value} />
                                </div>

                                <div className={styles.adminEventsListSkeleton__field}>
                                    <div className={styles.adminEventsListSkeleton__label} />
                                    <div className={styles.adminEventsListSkeleton__value} />
                                </div>
                            </div>

                            <div className={styles.adminEventsListSkeleton__meta}>
                                <div className={styles.adminEventsListSkeleton__field}>
                                    <div className={styles.adminEventsListSkeleton__label} />
                                    <div className={styles.adminEventsListSkeleton__value} />
                                </div>

                                <div className={styles.adminEventsListSkeleton__field}>
                                    <div className={styles.adminEventsListSkeleton__label} />
                                    <div className={styles.adminEventsListSkeleton__value} />
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <div className={styles.adminEventsListSkeleton__pagination}>
                {SKELETON_PAGES.map((item) => (
                    <div key={item} className={styles.adminEventsListSkeleton__paginationItem} />
                ))}
            </div>
        </div>
    );
}
