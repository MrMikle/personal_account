import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { EventType } from '@/domain/event';

import {
    formatEventDatePeriod,
    formatEventTime,
    formatNullableText,
    getAdminEventStatusView,
    shouldShowEventTimeRow,
} from '../../model/admin-events-page.helpers';
import type { AdminEventListItem } from '../../model/admin-events-page.types';
import { AdminEventStatusBadge } from '../admin-event-status-badge';

import styles from './admin-event-card.module.scss';

type AdminEventCardLabels = {
    auditory: string;
    delete: string;
    edit: string;
    eventDates: string;
    eventFormat: string;
    eventType: string;
    endTime: string;
    startTime: string;
};

type AdminEventCardProps = {
    emptyValue: string;
    event: AdminEventListItem;
    isDeleting: boolean;
    labels: AdminEventCardLabels;
    onDelete: (event: AdminEventListItem) => void;
    onEdit: (event: AdminEventListItem) => void;
};

export function AdminEventCard({
    emptyValue,
    event,
    isDeleting,
    labels,
    onDelete,
    onEdit,
}: AdminEventCardProps) {
    const t = useTranslations('Admin.eventsPage');

    const statusView = getAdminEventStatusView(event);
    const shouldShowAuditory = event.type === EventType.Close;
    const shouldShowTimeRow = shouldShowEventTimeRow(event);

    return (
        <article className={styles.adminEventCard}>
            <Link
                aria-label={formatNullableText(event.title, emptyValue)}
                className={styles.adminEventCard__pictureLink}
                href={`/admin/events/${event.id}`}
            >
                <span className={styles.adminEventCard__picture}>
                    {event.pictureSrc ? (
                        <Image
                            fill
                            unoptimized
                            alt=""
                            className={styles.adminEventCard__pictureImage}
                            sizes="320px"
                            src={event.pictureSrc}
                        />
                    ) : (
                        <span className={styles.adminEventCard__picturePlaceholder} />
                    )}
                </span>
            </Link>

            <div className={styles.adminEventCard__content}>
                <div className={styles.adminEventCard__headerBlock}>
                    <div className={styles.adminEventCard__header}>
                        <h3 className={styles.adminEventCard__title}>
                            <Link
                                className={styles.adminEventCard__titleLink}
                                href={`/admin/events/${event.id}`}
                            >
                                {formatNullableText(event.title, emptyValue)}
                            </Link>
                        </h3>

                        <div className={styles.adminEventCard__actions}>
                            <button
                                aria-label={labels.edit}
                                className={styles.adminEventCard__actionButton}
                                disabled={isDeleting}
                                type="button"
                                onClick={() => onEdit(event)}
                            >
                                <span
                                    className={[
                                        styles.adminEventCard__actionIcon,
                                        styles['adminEventCard__actionIcon--edit'],
                                    ].join(' ')}
                                    aria-hidden="true"
                                />
                            </button>

                            <button
                                aria-label={labels.delete}
                                className={styles.adminEventCard__actionButton}
                                disabled={isDeleting}
                                type="button"
                                onClick={() => onDelete(event)}
                            >
                                <span
                                    className={[
                                        styles.adminEventCard__actionIcon,
                                        styles['adminEventCard__actionIcon--delete'],
                                    ].join(' ')}
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    </div>

                    <div className={styles.adminEventCard__status}>
                        <AdminEventStatusBadge
                            label={t(`statuses.${statusView}`)}
                            status={statusView}
                        />
                    </div>
                </div>

                <div
                    className={[
                        styles.adminEventCard__meta,
                        !shouldShowAuditory ? styles['adminEventCard__meta--single'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    <div className={styles.adminEventCard__field}>
                        <p className={styles.adminEventCard__label}>{labels.eventType}</p>
                        <p className={styles.adminEventCard__value}>{t(`types.${event.type}`)}</p>
                    </div>

                    {shouldShowAuditory && (
                        <div className={styles.adminEventCard__field}>
                            <p className={styles.adminEventCard__label}>{labels.auditory}</p>
                            <p className={styles.adminEventCard__value}>
                                {t(`auditories.${event.auditory}`)}
                            </p>
                        </div>
                    )}
                </div>

                <div className={styles.adminEventCard__meta}>
                    <div className={styles.adminEventCard__field}>
                        <p className={styles.adminEventCard__label}>{labels.eventDates}</p>
                        <p className={styles.adminEventCard__value}>
                            {formatEventDatePeriod({
                                dateTimeFrom: event.dateTimeFrom,
                                dateTimeTo: event.dateTimeTo,
                                fallback: emptyValue,
                            })}
                        </p>
                    </div>

                    <div className={styles.adminEventCard__field}>
                        <p className={styles.adminEventCard__label}>{labels.eventFormat}</p>
                        <p className={styles.adminEventCard__value}>
                            {t(`formats.${event.format}`)}
                        </p>
                    </div>
                </div>

                {shouldShowTimeRow && (
                    <div className={styles.adminEventCard__meta}>
                        <div className={styles.adminEventCard__field}>
                            <p className={styles.adminEventCard__label}>{labels.startTime}</p>
                            <p className={styles.adminEventCard__value}>
                                {event.isTimeFromNeeded
                                    ? formatEventTime(event.dateTimeFrom, emptyValue)
                                    : emptyValue}
                            </p>
                        </div>

                        <div className={styles.adminEventCard__field}>
                            <p className={styles.adminEventCard__label}>{labels.endTime}</p>
                            <p className={styles.adminEventCard__value}>
                                {event.isTimeToNeeded
                                    ? formatEventTime(event.dateTimeTo, emptyValue)
                                    : emptyValue}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
}
