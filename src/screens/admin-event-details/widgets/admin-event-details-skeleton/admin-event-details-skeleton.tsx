import styles from './admin-event-details-skeleton.module.scss';

const INFO_ROWS = ['type', 'date', 'address', 'coords'];
const ADDITIONAL_ROWS = ['digest', 'digest-text', 'author', 'registration'];
const PARTICIPANTS = ['first', 'second', 'third'];

export function AdminEventDetailsSkeleton() {
    return (
        <div className={styles.adminEventDetailsSkeleton} aria-hidden="true">
            <div className={styles.adminEventDetailsSkeleton__topRow}>
                <div className={styles.adminEventDetailsSkeleton__subtitle} />

                <div className={styles.adminEventDetailsSkeleton__actionsBlock}>
                    <div className={styles.adminEventDetailsSkeleton__status} />

                    <div className={styles.adminEventDetailsSkeleton__actions}>
                        <div className={styles.adminEventDetailsSkeleton__actionIcon} />
                        <div className={styles.adminEventDetailsSkeleton__actionIcon} />
                    </div>
                </div>
            </div>

            <article className={styles.adminEventDetailsSkeleton__card}>
                <section className={styles.adminEventDetailsSkeleton__descriptionSection}>
                    <div className={styles.adminEventDetailsSkeleton__descriptionTitle} />

                    <div className={styles.adminEventDetailsSkeleton__descriptionText}>
                        <div className={styles.adminEventDetailsSkeleton__descriptionLine} />
                        <div className={styles.adminEventDetailsSkeleton__descriptionLine} />
                        <div
                            className={[
                                styles.adminEventDetailsSkeleton__descriptionLine,
                                styles['adminEventDetailsSkeleton__descriptionLine--short'],
                            ].join(' ')}
                        />
                    </div>
                </section>

                <div className={styles.adminEventDetailsSkeleton__picture} />

                <div className={styles.adminEventDetailsSkeleton__contentDivider} />

                <div className={styles.adminEventDetailsSkeleton__detailsInfo}>
                    <div className={styles.adminEventDetailsSkeleton__offlineContentGrid}>
                        <div className={styles.adminEventDetailsSkeleton__mainInfo}>
                            {INFO_ROWS.map((row, index) => (
                                <div
                                    key={row}
                                    className={
                                        index === 2
                                            ? styles.adminEventDetailsSkeleton__infoRowSingle
                                            : styles.adminEventDetailsSkeleton__infoRow
                                    }
                                >
                                    <div className={styles.adminEventDetailsSkeleton__infoItem}>
                                        <div className={styles.adminEventDetailsSkeleton__label} />
                                        <div className={styles.adminEventDetailsSkeleton__value} />
                                    </div>

                                    {index !== 2 && (
                                        <div className={styles.adminEventDetailsSkeleton__infoItem}>
                                            <div
                                                className={styles.adminEventDetailsSkeleton__label}
                                            />
                                            <div
                                                className={styles.adminEventDetailsSkeleton__value}
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className={styles.adminEventDetailsSkeleton__map} />
                    </div>

                    <div className={styles.adminEventDetailsSkeleton__mainInfo}>
                        {ADDITIONAL_ROWS.map((row, index) => (
                            <div
                                key={row}
                                className={
                                    index === 3
                                        ? styles.adminEventDetailsSkeleton__infoRow
                                        : styles.adminEventDetailsSkeleton__infoRowSingle
                                }
                            >
                                <div className={styles.adminEventDetailsSkeleton__infoItem}>
                                    <div className={styles.adminEventDetailsSkeleton__label} />
                                    <div className={styles.adminEventDetailsSkeleton__value} />
                                </div>

                                {index === 3 && (
                                    <div className={styles.adminEventDetailsSkeleton__infoItem}>
                                        <div className={styles.adminEventDetailsSkeleton__label} />
                                        <div className={styles.adminEventDetailsSkeleton__value} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <section className={styles.adminEventDetailsSkeleton__participants}>
                    <div className={styles.adminEventDetailsSkeleton__tabs}>
                        <div className={styles.adminEventDetailsSkeleton__tab} />
                        <div className={styles.adminEventDetailsSkeleton__tab} />
                    </div>

                    <div className={styles.adminEventDetailsSkeleton__participantList}>
                        {PARTICIPANTS.map((participant) => (
                            <div
                                key={participant}
                                className={styles.adminEventDetailsSkeleton__participant}
                            >
                                <div className={styles.adminEventDetailsSkeleton__avatar} />

                                <div className={styles.adminEventDetailsSkeleton__participantText}>
                                    <div
                                        className={
                                            styles.adminEventDetailsSkeleton__participantName
                                        }
                                    />
                                    <div
                                        className={
                                            styles.adminEventDetailsSkeleton__participantEmail
                                        }
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </article>
        </div>
    );
}
