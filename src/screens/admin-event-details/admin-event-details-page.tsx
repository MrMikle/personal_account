'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { useDeleteAdminEvent } from '@/features/admin/admin-events/delete-event';

import { DeleteConfirmModal } from '@/ui/delete-confirm-modal';
import { EventDescriptionSection } from '@/ui/event-description-section';
import { EventMap } from '@/ui/event-map';

import { EventFormat, EventStatus } from '@/domain/event';

import {
    formatBooleanValue,
    formatEventDate,
    formatEventDatePeriod,
    formatNullableText,
    formatPersonName,
    hasMapCoordinates,
    isOfflineEvent,
} from './model/admin-event-details-page.helpers';
import type { AdminEventDetailsState } from './model/admin-event-details-page.types';
import { AdminEventStatusSelect } from './ui/admin-event-status-select';
import { AdminEventDetailsSkeleton } from './widgets/admin-event-details-skeleton';
import { AdminEventParticipants } from './widgets/admin-event-participants';

import styles from './admin-event-details-page.module.scss';

type AdminEventDetailsPageProps = {
    eventId: string;
};

const EMPTY_VALUE = '—';

export function AdminEventDetailsPage({ eventId }: AdminEventDetailsPageProps) {
    const { eventRepository, fileRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Admin');
    const router = useRouter();

    const objectUrlsRef = useRef<string[]>([]);
    const requestIdRef = useRef(0);

    const [event, setEvent] = useState<AdminEventDetailsState | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [isStatusUpdating, setIsStatusUpdating] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const deleteEvent = useDeleteAdminEvent();

    const revokeObjectUrls = useCallback(() => {
        objectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
        objectUrlsRef.current = [];
    }, []);

    const loadEventDetails = useCallback(async () => {
        const requestId = requestIdRef.current + 1;
        const nextObjectUrls: string[] = [];

        requestIdRef.current = requestId;

        try {
            setIsLoading(true);
            setHasError(false);

            const loadedEvent = await eventRepository.getAdminById(eventId);
            let pictureSrc: string | null = null;

            if (loadedEvent.picture) {
                try {
                    const pictureBlob = await fileRepository.download(loadedEvent.picture.id);

                    pictureSrc = URL.createObjectURL(pictureBlob);
                    nextObjectUrls.push(pictureSrc);
                } catch {
                    pictureSrc = null;
                }
            }

            const participantAvatarEntries = await Promise.all(
                loadedEvent.participants.map(async (participant) => {
                    if (!participant.user?.avatar) {
                        return [participant.id, null] as const;
                    }

                    try {
                        const avatarBlob = await fileRepository.download(
                            participant.user.avatar.id,
                        );
                        const avatarSrc = URL.createObjectURL(avatarBlob);

                        nextObjectUrls.push(avatarSrc);

                        return [participant.id, avatarSrc] as const;
                    } catch {
                        return [participant.id, null] as const;
                    }
                }),
            );

            if (requestIdRef.current !== requestId) {
                nextObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
                return;
            }

            revokeObjectUrls();
            objectUrlsRef.current = nextObjectUrls;

            setEvent({
                ...loadedEvent,
                pictureSrc,
                participantAvatarSrcById: Object.fromEntries(participantAvatarEntries),
            });
        } catch {
            nextObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));

            if (requestIdRef.current !== requestId) {
                return;
            }

            setEvent(null);
            setHasError(true);

            showToast({
                type: 'error',
                message: t('eventsPage.details.loadError'),
            });
        } finally {
            if (requestIdRef.current === requestId) {
                setIsLoading(false);
            }
        }
    }, [eventId, eventRepository, fileRepository, revokeObjectUrls, showToast, t]);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadEventDetails();
        }, 0);

        return () => {
            window.clearTimeout(timeoutId);
            requestIdRef.current += 1;
            revokeObjectUrls();
        };
    }, [loadEventDetails, revokeObjectUrls]);

    async function handleStatusChange(nextStatus: EventStatus) {
        if (!event || nextStatus === event.status || isStatusUpdating) {
            return;
        }

        const previousStatus = event.status;

        try {
            setIsStatusUpdating(true);
            setEvent((currentEvent) =>
                currentEvent ? { ...currentEvent, status: nextStatus } : currentEvent,
            );

            await eventRepository.updateStatus({
                id: event.id,
                newStatus: nextStatus,
            });

            showToast({
                type: 'success',
                message: t('eventsPage.details.statusUpdateSuccess'),
            });
        } catch {
            setEvent((currentEvent) =>
                currentEvent ? { ...currentEvent, status: previousStatus } : currentEvent,
            );

            showToast({
                type: 'error',
                message: t('eventsPage.details.statusUpdateError'),
            });
        } finally {
            setIsStatusUpdating(false);
        }
    }

    function handleEditEvent() {
        router.push(`/admin/events/${eventId}/edit`);
    }

    function handleDeleteEvent() {
        setIsDeleteModalOpen(true);
    }

    async function handleConfirmDeleteEvent() {
        if (!event) {
            return;
        }

        const isDeleted = await deleteEvent.deleteEvent(event.id);

        if (!isDeleted) {
            return;
        }

        setIsDeleteModalOpen(false);
        router.push('/admin/events');
    }

    if (isLoading) {
        return (
            <section className={styles.adminEventDetailsPage} aria-busy="true">
                <header className={styles.adminEventDetailsPage__header}>
                    <h1 className={styles.adminEventDetailsPage__title}>{t('title')}</h1>

                    <nav
                        className={styles.adminEventDetailsPage__breadcrumbs}
                        aria-label="Breadcrumb"
                    >
                        <Link className={styles.adminEventDetailsPage__breadcrumbLink} href="/">
                            {t('home')}
                        </Link>

                        <span className={styles.adminEventDetailsPage__breadcrumbSeparator}>/</span>

                        <Link
                            className={styles.adminEventDetailsPage__breadcrumbLink}
                            href="/admin"
                        >
                            {t('title')}
                        </Link>

                        <span className={styles.adminEventDetailsPage__breadcrumbSeparator}>/</span>

                        <Link
                            className={styles.adminEventDetailsPage__breadcrumbLink}
                            href="/admin/events"
                        >
                            {t('eventsPage.title')}
                        </Link>

                        <span className={styles.adminEventDetailsPage__breadcrumbSeparator}>/</span>

                        <span
                            aria-current="page"
                            className={styles.adminEventDetailsPage__breadcrumbCurrent}
                        >
                            {t('eventsPage.details.loading')}
                        </span>
                    </nav>
                </header>

                <AdminEventDetailsSkeleton />
            </section>
        );
    }

    if (hasError || !event) {
        return (
            <section className={styles.adminEventDetailsPage}>
                <h1 className={styles.adminEventDetailsPage__title}>{t('title')}</h1>
                <p className={styles.adminEventDetailsPage__message}>
                    {t('eventsPage.details.loadError')}
                </p>
            </section>
        );
    }

    const eventTitle = formatNullableText(event.title, EMPTY_VALUE);
    const isEventDeleting = deleteEvent.deletingId === event.id;
    const shouldShowMap =
        isOfflineEvent(event.format) && hasMapCoordinates(event.latitude, event.longitude);
    const authorName = formatPersonName(event.author, EMPTY_VALUE);

    return (
        <section className={styles.adminEventDetailsPage}>
            <header className={styles.adminEventDetailsPage__header}>
                <h1 className={styles.adminEventDetailsPage__title}>{t('title')}</h1>

                <nav className={styles.adminEventDetailsPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.adminEventDetailsPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.adminEventDetailsPage__breadcrumbSeparator}>/</span>

                    <Link className={styles.adminEventDetailsPage__breadcrumbLink} href="/admin">
                        {t('title')}
                    </Link>

                    <span className={styles.adminEventDetailsPage__breadcrumbSeparator}>/</span>

                    <Link
                        className={styles.adminEventDetailsPage__breadcrumbLink}
                        href="/admin/events"
                    >
                        {t('eventsPage.title')}
                    </Link>

                    <span className={styles.adminEventDetailsPage__breadcrumbSeparator}>/</span>

                    <span
                        aria-current="page"
                        className={styles.adminEventDetailsPage__breadcrumbCurrent}
                    >
                        {eventTitle}
                    </span>
                </nav>

                <div className={styles.adminEventDetailsPage__topRow}>
                    <h2 className={styles.adminEventDetailsPage__subtitle}>{eventTitle}</h2>

                    <div className={styles.adminEventDetailsPage__actionsBlock}>
                        <AdminEventStatusSelect
                            disabled={isStatusUpdating || isEventDeleting}
                            labels={{
                                [EventStatus.Actual]: t('eventsPage.statuses.Actual'),
                                [EventStatus.Finished]: t('eventsPage.statuses.Finished'),
                                [EventStatus.Archive]: t('eventsPage.statuses.Archive'),
                                [EventStatus.Draft]: t('eventsPage.statuses.Draft'),
                            }}
                            value={event.status}
                            onChange={handleStatusChange}
                        />

                        <div className={styles.adminEventDetailsPage__actions}>
                            <button
                                disabled={isEventDeleting}
                                aria-label={t('eventsPage.card.edit')}
                                className={styles.adminEventDetailsPage__actionButton}
                                type="button"
                                onClick={handleEditEvent}
                            >
                                <span
                                    className={[
                                        styles.adminEventDetailsPage__actionIcon,
                                        styles['adminEventDetailsPage__actionIcon--edit'],
                                    ].join(' ')}
                                    aria-hidden="true"
                                />
                            </button>

                            <button
                                disabled={isEventDeleting}
                                aria-label={t('eventsPage.card.delete')}
                                className={styles.adminEventDetailsPage__actionButton}
                                type="button"
                                onClick={handleDeleteEvent}
                            >
                                <span
                                    className={[
                                        styles.adminEventDetailsPage__actionIcon,
                                        styles['adminEventDetailsPage__actionIcon--delete'],
                                    ].join(' ')}
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <article className={styles.adminEventDetailsPage__card}>
                <EventDescriptionSection
                    description={formatNullableText(event.description, EMPTY_VALUE)}
                    pictureSrc={event.pictureSrc}
                    title={t('eventsPage.details.description')}
                />

                <div className={styles.adminEventDetailsPage__contentDivider} />

                <div className={styles.adminEventDetailsPage__detailsInfo}>
                    {event.format === EventFormat.Offline ? (
                        <div className={styles.adminEventDetailsPage__offlineContentGrid}>
                            <div className={styles.adminEventDetailsPage__mainInfo}>
                                <div className={styles.adminEventDetailsPage__infoRow}>
                                    <div className={styles.adminEventDetailsPage__infoItem}>
                                        <p className={styles.adminEventDetailsPage__label}>
                                            {t('eventsPage.details.eventType')}
                                        </p>
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {t(`eventsPage.types.${event.type}`)}
                                        </p>
                                    </div>

                                    <div className={styles.adminEventDetailsPage__infoItem}>
                                        <p className={styles.adminEventDetailsPage__label}>
                                            {t('eventsPage.details.auditory')}
                                        </p>
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {t(`eventsPage.auditories.${event.auditory}`)}
                                        </p>
                                    </div>
                                </div>

                                <div className={styles.adminEventDetailsPage__infoRow}>
                                    <div className={styles.adminEventDetailsPage__infoItem}>
                                        <p className={styles.adminEventDetailsPage__label}>
                                            {t('eventsPage.details.eventDates')}
                                        </p>
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {formatEventDatePeriod({
                                                dateTimeFrom: event.dateTimeFrom,
                                                dateTimeTo: event.dateTimeTo,
                                                fallback: EMPTY_VALUE,
                                                isTimeFromNeeded: event.isTimeFromNeeded,
                                                isTimeToNeeded: event.isTimeToNeeded,
                                            })}
                                        </p>
                                    </div>

                                    <div className={styles.adminEventDetailsPage__infoItem}>
                                        <p className={styles.adminEventDetailsPage__label}>
                                            {t('eventsPage.details.eventFormat')}
                                        </p>
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {t(`eventsPage.formats.${event.format}`)}
                                        </p>
                                    </div>
                                </div>

                                <div className={styles.adminEventDetailsPage__infoRowSingle}>
                                    <div className={styles.adminEventDetailsPage__infoItem}>
                                        <p className={styles.adminEventDetailsPage__label}>
                                            {t('eventsPage.details.address')}
                                        </p>
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {formatNullableText(event.addressName, EMPTY_VALUE)}
                                        </p>
                                    </div>
                                </div>

                                <div className={styles.adminEventDetailsPage__infoRow}>
                                    <div className={styles.adminEventDetailsPage__infoItem}>
                                        <p className={styles.adminEventDetailsPage__label}>
                                            {t('eventsPage.details.longitude')}
                                        </p>
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {formatNullableText(event.longitude, EMPTY_VALUE)}
                                        </p>
                                    </div>

                                    <div className={styles.adminEventDetailsPage__infoItem}>
                                        <p className={styles.adminEventDetailsPage__label}>
                                            {t('eventsPage.details.latitude')}
                                        </p>
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {formatNullableText(event.latitude, EMPTY_VALUE)}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {shouldShowMap && (
                                <EventMap
                                    className={styles.adminEventDetailsPage__map}
                                    latitude={event.latitude!}
                                    longitude={event.longitude!}
                                    title={t('eventsPage.details.map')}
                                />
                            )}
                        </div>
                    ) : (
                        <div className={styles.adminEventDetailsPage__mainInfo}>
                            <div className={styles.adminEventDetailsPage__infoRow}>
                                <div className={styles.adminEventDetailsPage__infoItem}>
                                    <p className={styles.adminEventDetailsPage__label}>
                                        {t('eventsPage.details.eventType')}
                                    </p>
                                    <p className={styles.adminEventDetailsPage__value}>
                                        {t(`eventsPage.types.${event.type}`)}
                                    </p>
                                </div>

                                <div className={styles.adminEventDetailsPage__infoItem}>
                                    <p className={styles.adminEventDetailsPage__label}>
                                        {t('eventsPage.details.auditory')}
                                    </p>
                                    <p className={styles.adminEventDetailsPage__value}>
                                        {t(`eventsPage.auditories.${event.auditory}`)}
                                    </p>
                                </div>
                            </div>

                            <div className={styles.adminEventDetailsPage__infoRow}>
                                <div className={styles.adminEventDetailsPage__infoItem}>
                                    <p className={styles.adminEventDetailsPage__label}>
                                        {t('eventsPage.details.eventDates')}
                                    </p>
                                    <p className={styles.adminEventDetailsPage__value}>
                                        {formatEventDatePeriod({
                                            dateTimeFrom: event.dateTimeFrom,
                                            dateTimeTo: event.dateTimeTo,
                                            fallback: EMPTY_VALUE,
                                            isTimeFromNeeded: event.isTimeFromNeeded,
                                            isTimeToNeeded: event.isTimeToNeeded,
                                        })}
                                    </p>
                                </div>

                                <div className={styles.adminEventDetailsPage__infoItem}>
                                    <p className={styles.adminEventDetailsPage__label}>
                                        {t('eventsPage.details.eventFormat')}
                                    </p>
                                    <p className={styles.adminEventDetailsPage__value}>
                                        {t(`eventsPage.formats.${event.format}`)}
                                    </p>
                                </div>
                            </div>

                            <div className={styles.adminEventDetailsPage__infoRowSingle}>
                                <div className={styles.adminEventDetailsPage__infoItem}>
                                    <p className={styles.adminEventDetailsPage__label}>
                                        {t('eventsPage.details.link')}
                                    </p>

                                    {event.link ? (
                                        <a
                                            className={styles.adminEventDetailsPage__valueLink}
                                            href={event.link}
                                            rel="noreferrer"
                                            target="_blank"
                                        >
                                            {event.link}
                                        </a>
                                    ) : (
                                        <p className={styles.adminEventDetailsPage__value}>
                                            {EMPTY_VALUE}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className={styles.adminEventDetailsPage__mainInfo}>
                        <div className={styles.adminEventDetailsPage__infoRowSingle}>
                            <div className={styles.adminEventDetailsPage__infoItem}>
                                <p className={styles.adminEventDetailsPage__label}>
                                    {t('eventsPage.details.includeInDigest')}
                                </p>
                                <p className={styles.adminEventDetailsPage__value}>
                                    {formatBooleanValue(
                                        event.isDigestNeeded,
                                        t('eventsPage.details.yes'),
                                        t('eventsPage.details.no'),
                                    )}
                                </p>
                            </div>
                        </div>

                        {event.isDigestNeeded && (
                            <div className={styles.adminEventDetailsPage__infoRowSingle}>
                                <div className={styles.adminEventDetailsPage__infoItem}>
                                    <p className={styles.adminEventDetailsPage__label}>
                                        {t('eventsPage.details.digestText')}
                                    </p>
                                    <div
                                        className={styles.adminEventDetailsPage__htmlValue}
                                        dangerouslySetInnerHTML={{
                                            __html: formatNullableText(
                                                event.digestText,
                                                EMPTY_VALUE,
                                            ),
                                        }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className={styles.adminEventDetailsPage__infoRowSingle}>
                            <div className={styles.adminEventDetailsPage__infoItem}>
                                <p className={styles.adminEventDetailsPage__label}>
                                    {t('eventsPage.details.author')}
                                </p>
                                <p className={styles.adminEventDetailsPage__value}>{authorName}</p>
                            </div>
                        </div>

                        <div
                            className={
                                event.isRegistrationRequired
                                    ? styles.adminEventDetailsPage__infoRow
                                    : styles.adminEventDetailsPage__infoRowSingle
                            }
                        >
                            <div className={styles.adminEventDetailsPage__infoItem}>
                                <p className={styles.adminEventDetailsPage__label}>
                                    {t('eventsPage.details.registrationRequired')}
                                </p>
                                <p className={styles.adminEventDetailsPage__value}>
                                    {formatBooleanValue(
                                        event.isRegistrationRequired,
                                        t('eventsPage.details.yes'),
                                        t('eventsPage.details.no'),
                                    )}
                                </p>
                            </div>

                            {event.isRegistrationRequired && (
                                <div className={styles.adminEventDetailsPage__infoItem}>
                                    <p className={styles.adminEventDetailsPage__label}>
                                        {t('eventsPage.details.registrationLastDate')}
                                    </p>
                                    <p className={styles.adminEventDetailsPage__value}>
                                        {formatEventDate(event.registrationLastDate, EMPTY_VALUE)}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <AdminEventParticipants
                    avatarSrcByParticipantId={event.participantAvatarSrcById}
                    emptyValue={EMPTY_VALUE}
                    labels={{
                        additionalInfo: t('eventsPage.details.additionalInfo'),
                        externalParticipants: t('eventsPage.details.externalParticipants'),
                        innerParticipants: t('eventsPage.details.innerParticipants'),
                        nextPage: t('eventsPage.nextPage'),
                        page: t('eventsPage.pagination'),
                        previousPage: t('eventsPage.previousPage'),
                    }}
                    participants={event.participants}
                />
            </article>
            {isDeleteModalOpen && (
                <DeleteConfirmModal
                    isDeleting={isEventDeleting}
                    itemTitle={eventTitle}
                    labels={{
                        cancel: t('eventsPage.deleteConfirm.cancel'),
                        close: t('eventsPage.deleteConfirm.close'),
                        confirm: t('eventsPage.deleteConfirm.confirm'),
                        description: t('eventsPage.deleteConfirm.description'),
                    }}
                    title={t('eventsPage.deleteConfirm.title')}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleConfirmDeleteEvent}
                />
            )}
        </section>
    );
}
