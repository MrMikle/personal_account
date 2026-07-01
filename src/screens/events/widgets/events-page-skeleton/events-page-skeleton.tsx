import styles from './events-page-skeleton.module.scss';

const SKELETON_CARDS_COUNT = 6;

function EventCardSkeleton() {
    return (
        <article className={styles.eventsPageSkeleton__card}>
            <div className={styles.eventsPageSkeleton__picture} />

            <div className={styles.eventsPageSkeleton__content}>
                <div className={styles.eventsPageSkeleton__header}>
                    <div className={styles.eventsPageSkeleton__title} />
                    <div className={styles.eventsPageSkeleton__status} />
                </div>

                <div className={styles.eventsPageSkeleton__meta}>
                    <div className={styles.eventsPageSkeleton__metaBlock}>
                        <div className={styles.eventsPageSkeleton__label} />
                        <div className={styles.eventsPageSkeleton__value} />
                    </div>

                    <div className={styles.eventsPageSkeleton__metaBlock}>
                        <div className={styles.eventsPageSkeleton__label} />
                        <div className={styles.eventsPageSkeleton__valueShort} />
                    </div>
                </div>
            </div>
        </article>
    );
}

export function EventsPageSkeleton() {
    return (
        <div className={styles.eventsPageSkeleton} aria-hidden="true">
            <div className={styles.eventsPageSkeleton__list}>
                {Array.from({ length: SKELETON_CARDS_COUNT }).map((_, index) => (
                    <EventCardSkeleton key={index} />
                ))}
            </div>

            <div className={styles.eventsPageSkeleton__pagination}>
                <div className={styles.eventsPageSkeleton__paginationArrow} />

                <div className={styles.eventsPageSkeleton__paginationPages}>
                    <div className={styles.eventsPageSkeleton__paginationPage} />
                    <div className={styles.eventsPageSkeleton__paginationPage} />
                    <div className={styles.eventsPageSkeleton__paginationPage} />
                    <div className={styles.eventsPageSkeleton__paginationPage} />
                    <div className={styles.eventsPageSkeleton__paginationPage} />
                </div>

                <div className={styles.eventsPageSkeleton__paginationArrow} />
            </div>
        </div>
    );
}
