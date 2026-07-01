'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { useDeleteAdminEvent } from '@/features/admin/admin-events/delete-event';

import { DeleteConfirmModal } from '@/ui/delete-confirm-modal';
import { Pagination } from '@/ui/pagination';

import type { PaginationMeta } from '@/domain/common';

import {
    ADMIN_EVENTS_PAGE_SIZE,
    DEFAULT_ADMIN_EVENTS_PAGE,
    formatNullableText,
    getAdminEventFormatSearchParam,
    getAdminEventsPathWithSearchParams,
    getAdminEventStatusSearchParam,
    getAdminEventTypeSearchParam,
    getClientTimezoneOffsetMinutes,
    getEventDateTimeSearchParam,
    getPositiveIntegerSearchParam,
} from './model/admin-events-page.helpers';
import type { AdminEventListItem, AdminEventsFilterValues } from './model/admin-events-page.types';
import { AdminEventsFilterPanel } from './widgets/admin-events-filter-panel';
import { AdminEventsList } from './widgets/admin-events-list';
import { AdminEventsListSkeleton } from './widgets/admin-events-list-skeleton';

import styles from './admin-events-page.module.scss';

const EMPTY_VALUE = '—';

export function AdminEventsPage() {
    const { eventRepository, fileRepository } = useDependencies();
    const { showToast } = useToast();

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const t = useTranslations('Admin');
    const locale = useLocale();
    const datePickerLocale = locale === 'en' ? 'en' : 'ru';

    const page = getPositiveIntegerSearchParam(searchParams.get('page'), DEFAULT_ADMIN_EVENTS_PAGE);

    const name = searchParams.get('name') ?? '';
    const status = getAdminEventStatusSearchParam(searchParams.get('status')) ?? '';
    const eventType = getAdminEventTypeSearchParam(searchParams.get('eventType')) ?? '';
    const eventFormat = getAdminEventFormatSearchParam(searchParams.get('format')) ?? '';
    const eventDate = searchParams.get('eventDate') ?? '';

    const filters: AdminEventsFilterValues = {
        eventDate,
        eventFormat,
        eventType,
        name,
        status,
    };

    const filtersKey = `${name}-${status}-${eventType}-${eventFormat}-${eventDate}`;

    const pictureObjectUrlsRef = useRef<string[]>([]);
    const requestIdRef = useRef(0);

    const [events, setEvents] = useState<AdminEventListItem[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(null);
    const [eventToDelete, setEventToDelete] = useState<AdminEventListItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const deleteEvent = useDeleteAdminEvent();

    const revokePictureObjectUrls = useCallback(() => {
        pictureObjectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
        pictureObjectUrlsRef.current = [];
    }, []);

    const loadEvents = useCallback(
        async ({ showLoading = true } = {}) => {
            const requestId = requestIdRef.current + 1;
            const nextPictureObjectUrls: string[] = [];

            requestIdRef.current = requestId;

            try {
                if (showLoading) {
                    setIsLoading(true);
                }
                setHasError(false);

                const eventsList = await eventRepository.getAdminList({
                    name,
                    status: status || undefined,
                    eventType: eventType || undefined,
                    eventFormat: eventFormat || undefined,
                    eventDate: getEventDateTimeSearchParam(eventDate),
                    timezoneOffset: getClientTimezoneOffsetMinutes(),
                    page,
                    pageSize: ADMIN_EVENTS_PAGE_SIZE,
                });

                const eventsWithPictures = await Promise.all(
                    eventsList.results.map(async (event) => {
                        if (!event.picture) {
                            return {
                                ...event,
                                pictureSrc: null,
                            };
                        }

                        try {
                            const pictureBlob = await fileRepository.download(event.picture.id);
                            const pictureSrc = URL.createObjectURL(pictureBlob);

                            nextPictureObjectUrls.push(pictureSrc);

                            return {
                                ...event,
                                pictureSrc,
                            };
                        } catch {
                            return {
                                ...event,
                                pictureSrc: null,
                            };
                        }
                    }),
                );

                if (requestIdRef.current !== requestId) {
                    nextPictureObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
                    return;
                }

                revokePictureObjectUrls();
                pictureObjectUrlsRef.current = nextPictureObjectUrls;

                setEvents(eventsWithPictures);
                setPaginationMeta(eventsList.meta);
            } catch {
                nextPictureObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));

                if (requestIdRef.current !== requestId) {
                    return;
                }

                setEvents([]);
                setPaginationMeta(null);
                setHasError(true);

                showToast({
                    type: 'error',
                    message: t('eventsPage.loadError'),
                });
            } finally {
                if (showLoading && requestIdRef.current === requestId) {
                    setIsLoading(false);
                }
            }
        },
        [
            eventDate,
            eventFormat,
            eventRepository,
            eventType,
            fileRepository,
            name,
            page,
            revokePictureObjectUrls,
            showToast,
            status,
            t,
        ],
    );

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadEvents();
        }, 0);

        return () => {
            window.clearTimeout(timeoutId);
            requestIdRef.current += 1;
            revokePictureObjectUrls();
        };
    }, [loadEvents, revokePictureObjectUrls]);

    function handleFilterSubmit(nextFilters: AdminEventsFilterValues) {
        router.push(
            getAdminEventsPathWithSearchParams({
                pathname,
                searchParams,
                filters: nextFilters,
                page: DEFAULT_ADMIN_EVENTS_PAGE,
            }),
        );
    }

    function handlePageChange(nextPage: number) {
        router.push(
            getAdminEventsPathWithSearchParams({
                pathname,
                searchParams,
                page: nextPage,
            }),
        );
    }

    function handleAddEvent() {
        router.push('/admin/events/create');
    }

    function handleEditEvent(event: AdminEventListItem) {
        router.push(`/admin/events/${event.id}/edit`);
    }

    function handleDeleteEvent(event: AdminEventListItem) {
        setEventToDelete(event);
    }

    async function handleConfirmDeleteEvent() {
        if (!eventToDelete) {
            return;
        }

        const isDeleted = await deleteEvent.deleteEvent(eventToDelete.id);

        if (!isDeleted) {
            return;
        }

        setEventToDelete(null);

        if (events.length === 1 && page > DEFAULT_ADMIN_EVENTS_PAGE) {
            router.push(
                getAdminEventsPathWithSearchParams({
                    pathname,
                    searchParams,
                    page: page - 1,
                }),
            );

            return;
        }

        await loadEvents({ showLoading: false });
    }

    return (
        <section className={styles.adminEventsPage}>
            <header className={styles.adminEventsPage__header}>
                <h1 className={styles.adminEventsPage__title}>{t('title')}</h1>

                <nav className={styles.adminEventsPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.adminEventsPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.adminEventsPage__breadcrumbSeparator}>/</span>

                    <Link className={styles.adminEventsPage__breadcrumbLink} href="/admin">
                        {t('title')}
                    </Link>

                    <span className={styles.adminEventsPage__breadcrumbSeparator}>/</span>

                    <span aria-current="page" className={styles.adminEventsPage__breadcrumbCurrent}>
                        {t('eventsPage.title')}
                    </span>
                </nav>

                <h2 className={styles.adminEventsPage__subtitle}>{t('eventsPage.title')}</h2>

                <button
                    className={styles.adminEventsPage__addButton}
                    type="button"
                    onClick={handleAddEvent}
                >
                    <span>{t('eventsPage.addEvent')}</span>
                    <span className={styles.adminEventsPage__addIcon} aria-hidden="true" />
                </button>
            </header>

            <AdminEventsFilterPanel
                key={filtersKey}
                calendarLabel={t('eventsPage.calendar')}
                clearDateLabel={t('eventsPage.clearDate')}
                datePickerLocale={datePickerLocale}
                filters={filters}
                labels={{
                    eventDate: t('eventsPage.filters.eventDate'),
                    eventDatePlaceholder: t('eventsPage.filters.eventDatePlaceholder'),
                    eventFormat: t('eventsPage.filters.eventFormat'),
                    eventName: t('eventsPage.filters.eventName'),
                    eventType: t('eventsPage.filters.eventType'),
                    filters: t('eventsPage.filters.toggle'),
                    search: t('eventsPage.filters.search'),
                    status: t('eventsPage.filters.status'),
                    title: t('eventsPage.filters.title'),
                }}
                options={{
                    eventFormats: [
                        {
                            value: '',
                            label: t('eventsPage.filters.allFormats'),
                        },
                        {
                            value: 'Offline',
                            label: t('eventsPage.formats.Offline'),
                        },
                        {
                            value: 'Online',
                            label: t('eventsPage.formats.Online'),
                        },
                    ],
                    eventTypes: [
                        {
                            value: '',
                            label: t('eventsPage.filters.allTypes'),
                        },
                        {
                            value: 'Open',
                            label: t('eventsPage.types.Open'),
                        },
                        {
                            value: 'Close',
                            label: t('eventsPage.types.Close'),
                        },
                    ],
                    statuses: [
                        {
                            value: '',
                            label: t('eventsPage.filters.allStatuses'),
                        },
                        {
                            value: 'Actual',
                            label: t('eventsPage.statuses.Actual'),
                        },
                        {
                            value: 'Finished',
                            label: t('eventsPage.statuses.Finished'),
                        },
                        {
                            value: 'Archive',
                            label: t('eventsPage.statuses.Archive'),
                        },
                        {
                            value: 'Draft',
                            label: t('eventsPage.statuses.Draft'),
                        },
                    ],
                }}
                onSubmit={handleFilterSubmit}
            />

            {isLoading && <AdminEventsListSkeleton />}

            {!isLoading && hasError && (
                <p className={styles.adminEventsPage__message}>{t('eventsPage.loadError')}</p>
            )}

            {!isLoading && !hasError && events.length === 0 && (
                <p className={styles.adminEventsPage__message}>{t('eventsPage.empty')}</p>
            )}

            {!isLoading && !hasError && events.length > 0 && (
                <>
                    <AdminEventsList
                        deletingId={deleteEvent.deletingId}
                        emptyValue={EMPTY_VALUE}
                        events={events}
                        labels={{
                            auditory: t('eventsPage.card.auditory'),
                            delete: t('eventsPage.card.delete'),
                            edit: t('eventsPage.card.edit'),
                            eventDates: t('eventsPage.card.eventDates'),
                            eventFormat: t('eventsPage.card.eventFormat'),
                            eventType: t('eventsPage.card.eventType'),
                            endTime: t('eventsPage.card.endTime'),
                            startTime: t('eventsPage.card.startTime'),
                        }}
                        onDelete={handleDeleteEvent}
                        onEdit={handleEditEvent}
                    />

                    {paginationMeta && (
                        <Pagination
                            meta={paginationMeta}
                            nextLabel={t('eventsPage.nextPage')}
                            pageLabel={t('eventsPage.pagination')}
                            previousLabel={t('eventsPage.previousPage')}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}
            {eventToDelete && (
                <DeleteConfirmModal
                    isDeleting={deleteEvent.deletingId === eventToDelete.id}
                    itemTitle={formatNullableText(eventToDelete.title, EMPTY_VALUE)}
                    labels={{
                        cancel: t('eventsPage.deleteConfirm.cancel'),
                        close: t('eventsPage.deleteConfirm.close'),
                        confirm: t('eventsPage.deleteConfirm.confirm'),
                        description: t('eventsPage.deleteConfirm.description'),
                    }}
                    title={t('eventsPage.deleteConfirm.title')}
                    onClose={() => setEventToDelete(null)}
                    onConfirm={handleConfirmDeleteEvent}
                />
            )}
        </section>
    );
}
