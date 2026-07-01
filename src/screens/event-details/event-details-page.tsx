'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { RegisterForEventAction } from '@/features/events/register-for-event';

import { EventDescriptionSection } from '@/ui/event-description-section';
import { EventMap } from '@/ui/event-map';

import { EventFormat } from '@/domain/event';

import {
    formatEventDate,
    formatEventPeriod,
    formatNullableText,
    getEventFormatTranslationKey,
    hasMapCoordinates,
    isOfflineEvent,
} from './model/event-details-page.helpers';
import type { EventDetails } from './model/event-details-page.types';
import { EventDetailsPageSkeleton } from './widgets/event-details-page-skeleton';

import styles from './event-details-page.module.scss';

type EventDetailsPageProps = {
    eventId: string;
    isAuthenticated: boolean;
};

const EMPTY_VALUE = '—';

export function EventDetailsPage({ eventId, isAuthenticated }: EventDetailsPageProps) {
    const { eventRepository, fileRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Events');

    const [event, setEvent] = useState<EventDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        let isCancelled = false;
        let pictureObjectUrl: string | null = null;

        async function loadEventDetails() {
            try {
                setIsLoading(true);
                setHasError(false);

                const loadedEvent = await eventRepository.getPublicById(eventId);

                let pictureSrc: string | null = null;

                if (loadedEvent.picture) {
                    try {
                        const pictureBlob = await fileRepository.download(loadedEvent.picture.id);

                        pictureSrc = URL.createObjectURL(pictureBlob);
                        pictureObjectUrl = pictureSrc;

                        if (isCancelled) {
                            URL.revokeObjectURL(pictureSrc);
                            return;
                        }
                    } catch {
                        pictureSrc = null;
                    }
                }

                if (!isCancelled) {
                    setEvent({
                        ...loadedEvent,
                        pictureSrc,
                    });
                }
            } catch {
                if (!isCancelled) {
                    setEvent(null);
                    setHasError(true);

                    showToast({
                        type: 'error',
                        message: t('details.loadError'),
                    });
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        }

        void loadEventDetails();

        return () => {
            isCancelled = true;

            if (pictureObjectUrl) {
                URL.revokeObjectURL(pictureObjectUrl);
            }
        };
    }, [eventId, eventRepository, fileRepository, showToast, t]);

    if (isLoading) {
        return (
            <section className={styles.eventDetailsPage} aria-busy="true">
                <h1 className={styles.eventDetailsPage__pageTitle}>{t('title')}</h1>
                <EventDetailsPageSkeleton />
            </section>
        );
    }

    if (hasError || !event) {
        return (
            <section className={styles.eventDetailsPage}>
                <h1 className={styles.eventDetailsPage__pageTitle}>{t('title')}</h1>
                <p className={styles.eventDetailsPage__message}>{t('details.loadError')}</p>
            </section>
        );
    }

    const eventTitle = formatNullableText(event.title, EMPTY_VALUE);
    const shouldShowMap =
        isOfflineEvent(event.format) && hasMapCoordinates(event.latitude, event.longitude);

    return (
        <section className={styles.eventDetailsPage}>
            <header className={styles.eventDetailsPage__header}>
                <h1 className={styles.eventDetailsPage__pageTitle}>{t('title')}</h1>

                <nav className={styles.eventDetailsPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.eventDetailsPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.eventDetailsPage__breadcrumbSeparator}>/</span>

                    <Link className={styles.eventDetailsPage__breadcrumbLink} href="/events">
                        {t('title')}
                    </Link>

                    <span className={styles.eventDetailsPage__breadcrumbSeparator}>/</span>

                    <span
                        aria-current="page"
                        className={styles.eventDetailsPage__breadcrumbCurrent}
                    >
                        {eventTitle}
                    </span>
                </nav>

                <div className={styles.eventDetailsPage__titleRow}>
                    <h2 className={styles.eventDetailsPage__title}>{eventTitle}</h2>

                    <RegisterForEventAction event={event} isAuthenticated={isAuthenticated} />
                </div>
            </header>

            <article className={styles.eventDetailsPage__card}>
                <EventDescriptionSection
                    description={formatNullableText(event.description, EMPTY_VALUE)}
                    pictureSrc={event.pictureSrc}
                    title={t('details.description')}
                />

                <div className={styles.eventDetailsPage__info}>
                    {event.isRegistrationRequired && (
                        <div className={styles.eventDetailsPage__infoRow}>
                            <div className={styles.eventDetailsPage__infoItem}>
                                <p className={styles.eventDetailsPage__label}>
                                    {t('details.registrationLastDate')}
                                </p>

                                <p className={styles.eventDetailsPage__value}>
                                    {formatEventDate(event.registrationLastDate, EMPTY_VALUE)}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className={styles.eventDetailsPage__infoRow}>
                        <div className={styles.eventDetailsPage__infoItem}>
                            <p className={styles.eventDetailsPage__label}>{t('eventDates')}</p>

                            <p className={styles.eventDetailsPage__value}>
                                {formatEventPeriod({
                                    dateTimeFrom: event.dateTimeFrom,
                                    dateTimeTo: event.dateTimeTo,
                                    fallback: EMPTY_VALUE,
                                    isTimeFromNeeded: event.isTimeFromNeeded,
                                    isTimeToNeeded: event.isTimeToNeeded,
                                })}
                            </p>
                        </div>

                        {event.format === EventFormat.Offline && (
                            <div className={styles.eventDetailsPage__infoItem}>
                                <p className={styles.eventDetailsPage__label}>{t('eventFormat')}</p>

                                <p className={styles.eventDetailsPage__value}>
                                    {t(getEventFormatTranslationKey(event.format))}
                                </p>
                            </div>
                        )}
                    </div>

                    {event.format === EventFormat.Offline && (
                        <div className={styles.eventDetailsPage__infoRow}>
                            <div className={styles.eventDetailsPage__infoItem}>
                                <p className={styles.eventDetailsPage__label}>
                                    {t('details.address')}
                                </p>

                                <p className={styles.eventDetailsPage__value}>
                                    {formatNullableText(event.addressName, EMPTY_VALUE)}
                                </p>
                            </div>

                            {shouldShowMap && (
                                <EventMap
                                    latitude={event.latitude!}
                                    longitude={event.longitude!}
                                    title={t('details.map')}
                                />
                            )}
                        </div>
                    )}

                    {event.format === EventFormat.Online && (
                        <div className={styles.eventDetailsPage__infoRow}>
                            <div className={styles.eventDetailsPage__infoItem}>
                                <p className={styles.eventDetailsPage__label}>{t('eventFormat')}</p>

                                <p className={styles.eventDetailsPage__value}>
                                    {t(getEventFormatTranslationKey(event.format))}
                                </p>
                            </div>

                            <div className={styles.eventDetailsPage__infoItem}>
                                <p className={styles.eventDetailsPage__label}>
                                    {t('details.link')}
                                </p>

                                {event.link ? (
                                    <a
                                        className={styles.eventDetailsPage__valueLink}
                                        href={event.link}
                                        rel="noreferrer"
                                        target="_blank"
                                    >
                                        {event.link}
                                    </a>
                                ) : (
                                    <p className={styles.eventDetailsPage__value}>{EMPTY_VALUE}</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </article>
        </section>
    );
}
