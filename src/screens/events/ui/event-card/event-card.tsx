import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import {
    formatEventPeriod,
    formatNullableText,
    getEventFormatTranslationKey,
    isEventFinished,
} from '../../model/events-page.helpers';
import type { EventListItem } from '../../model/events-page.types';

import styles from './event-card.module.scss';

type EventCardProps = {
    emptyValue: string;
    event: EventListItem;
};

export function EventCard({ emptyValue, event }: EventCardProps) {
    const t = useTranslations('Events');

    return (
        <Link className={styles.eventCard} href={`/events/${event.id}`}>
            <div className={styles.eventCard__picture} aria-hidden="true">
                {event.pictureSrc ? (
                    <Image
                        fill
                        unoptimized
                        alt=""
                        className={styles.eventCard__pictureImage}
                        sizes="280px"
                        src={event.pictureSrc}
                    />
                ) : (
                    <span className={styles.eventCard__picturePlaceholder} />
                )}
            </div>

            <div className={styles.eventCard__content}>
                <div className={styles.eventCard__header}>
                    <div className={styles.eventCard__headerContent}>
                        <h2 className={styles.eventCard__title}>
                            {formatNullableText(event.title, emptyValue)}
                        </h2>

                        {isEventFinished(event.dateTimeFrom, event.dateTimeTo) && (
                            <span className={styles.eventCard__status}>{t('finished')}</span>
                        )}
                    </div>
                </div>

                <div className={styles.eventCard__meta}>
                    <div className={styles.eventCard__metaBlock}>
                        <p className={styles.eventCard__label}>{t('eventDates')}</p>
                        <p className={styles.eventCard__value}>
                            {formatEventPeriod({
                                dateTimeFrom: event.dateTimeFrom,
                                dateTimeTo: event.dateTimeTo,
                                fallback: emptyValue,
                                isTimeFromNeeded: event.isTimeFromNeeded,
                                isTimeToNeeded: event.isTimeToNeeded,
                            })}
                        </p>
                    </div>

                    <div className={styles.eventCard__metaBlock}>
                        <p className={styles.eventCard__label}>{t('eventFormat')}</p>
                        <p className={styles.eventCard__value}>
                            {t(getEventFormatTranslationKey(event.format))}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    );
}
