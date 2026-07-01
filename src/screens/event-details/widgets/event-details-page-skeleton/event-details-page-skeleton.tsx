import styles from './event-details-page-skeleton.module.scss';

export function EventDetailsPageSkeleton() {
    return (
        <section className={styles.eventDetailsPageSkeleton} aria-hidden="true">
            <header className={styles.eventDetailsPageSkeleton__header}>
                <div className={styles.eventDetailsPageSkeleton__breadcrumbs}>
                    <div className={styles.eventDetailsPageSkeleton__breadcrumbItem} />
                    <div className={styles.eventDetailsPageSkeleton__breadcrumbSeparator} />
                    <div className={styles.eventDetailsPageSkeleton__breadcrumbItem} />
                    <div className={styles.eventDetailsPageSkeleton__breadcrumbSeparator} />
                    <div className={styles.eventDetailsPageSkeleton__breadcrumbCurrent} />
                </div>

                <div className={styles.eventDetailsPageSkeleton__titleRow}>
                    <div className={styles.eventDetailsPageSkeleton__title} />
                    <div className={styles.eventDetailsPageSkeleton__button} />
                </div>
            </header>

            <article className={styles.eventDetailsPageSkeleton__card}>
                <section className={styles.eventDetailsPageSkeleton__descriptionSection}>
                    <div className={styles.eventDetailsPageSkeleton__descriptionHeader}>
                        <div className={styles.eventDetailsPageSkeleton__descriptionTitle} />
                        <div className={styles.eventDetailsPageSkeleton__chevron} />
                    </div>

                    <div className={styles.eventDetailsPageSkeleton__descriptionText}>
                        <div className={styles.eventDetailsPageSkeleton__descriptionLine} />
                        <div className={styles.eventDetailsPageSkeleton__descriptionLine} />
                        <div
                            className={[
                                styles.eventDetailsPageSkeleton__descriptionLine,
                                styles['eventDetailsPageSkeleton__descriptionLine--short'],
                            ].join(' ')}
                        />
                    </div>
                </section>

                <div className={styles.eventDetailsPageSkeleton__picture} />

                <div className={styles.eventDetailsPageSkeleton__info}>
                    <div className={styles.eventDetailsPageSkeleton__infoRow}>
                        <div className={styles.eventDetailsPageSkeleton__infoItem}>
                            <div className={styles.eventDetailsPageSkeleton__label} />
                            <div className={styles.eventDetailsPageSkeleton__value} />
                        </div>
                    </div>

                    <div className={styles.eventDetailsPageSkeleton__infoRow}>
                        <div className={styles.eventDetailsPageSkeleton__infoItem}>
                            <div className={styles.eventDetailsPageSkeleton__label} />
                            <div className={styles.eventDetailsPageSkeleton__value} />
                        </div>

                        <div className={styles.eventDetailsPageSkeleton__infoItem}>
                            <div className={styles.eventDetailsPageSkeleton__label} />
                            <div className={styles.eventDetailsPageSkeleton__value} />
                        </div>
                    </div>

                    <div className={styles.eventDetailsPageSkeleton__infoRow}>
                        <div className={styles.eventDetailsPageSkeleton__infoItem}>
                            <div className={styles.eventDetailsPageSkeleton__label} />
                            <div className={styles.eventDetailsPageSkeleton__value} />
                        </div>

                        <div className={styles.eventDetailsPageSkeleton__map} />
                    </div>
                </div>
            </article>
        </section>
    );
}
