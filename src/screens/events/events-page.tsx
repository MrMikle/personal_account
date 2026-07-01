'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { Pagination } from '@/ui/pagination';

import type { PaginationMeta } from '@/domain/common';
import { EventAuditory, getEventAuditoriesByUserTypes } from '@/domain/event';

import {
    getClientTimezoneOffsetMinutes,
    getEventDateTimeSearchParam,
    getPositiveIntegerSearchParam,
} from './model/events-page.helpers';
import type { EventListItem } from './model/events-page.types';
import { EventsList } from './widgets/events-list';
import { EventsPageSkeleton } from './widgets/events-page-skeleton';
import { EventsSearchForm } from './widgets/events-search-form';

import styles from './events-page.module.scss';

const EVENTS_PAGE_SIZE = 6;
const DEFAULT_PAGE = 1;

type EventsPageProps = {
    isAuthenticated: boolean;
};

export function EventsPage({ isAuthenticated }: EventsPageProps) {
    const { currentUserStore, eventRepository, fileRepository, profileRepository } =
        useDependencies();
    const { showToast } = useToast();

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const t = useTranslations('Events');
    const locale = useLocale();
    const datePickerLocale = locale === 'en' ? 'en' : 'ru';

    const page = getPositiveIntegerSearchParam(searchParams.get('page'), DEFAULT_PAGE);
    const name = searchParams.get('name') ?? '';
    const eventDate = searchParams.get('eventDate') ?? '';

    const [events, setEvents] = useState<EventListItem[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const updateSearchParams = (nextParams: {
        eventDate?: string;
        name?: string;
        page?: number;
    }) => {
        const nextSearchParams = new URLSearchParams(searchParams.toString());

        if (nextParams.name !== undefined) {
            const normalizedName = nextParams.name.trim();

            if (normalizedName) {
                nextSearchParams.set('name', normalizedName);
            } else {
                nextSearchParams.delete('name');
            }
        }

        if (nextParams.eventDate !== undefined) {
            if (nextParams.eventDate) {
                nextSearchParams.set('eventDate', nextParams.eventDate);
            } else {
                nextSearchParams.delete('eventDate');
            }
        }

        if (nextParams.page !== undefined) {
            nextSearchParams.set('page', String(nextParams.page));
        }

        router.push(`${pathname}?${nextSearchParams.toString()}`);
    };

    const handleSearchSubmit = (values: { eventDate: string; name: string }) => {
        updateSearchParams({
            eventDate: values.eventDate,
            name: values.name,
            page: DEFAULT_PAGE,
        });
    };

    const handlePageChange = (nextPage: number) => {
        updateSearchParams({
            page: nextPage,
        });
    };

    useEffect(() => {
        let isCancelled = false;
        const pictureObjectUrls: string[] = [];

        async function loadEvents() {
            try {
                setIsLoading(true);
                setHasError(false);

                const params = {
                    name,
                    eventDate: getEventDateTimeSearchParam(eventDate),
                    timezoneOffset: getClientTimezoneOffsetMinutes(),
                    page,
                    pageSize: EVENTS_PAGE_SIZE,
                };

                const eventsList = isAuthenticated
                    ? await eventRepository.getPublicAuthList(params)
                    : await eventRepository.getPublicList(params);

                const currentUser = isAuthenticated
                    ? await currentUserStore.getOrLoadCurrentUser(() =>
                          profileRepository.getProfile(),
                      )
                    : null;

                const allowedAuditories = currentUser
                    ? getEventAuditoriesByUserTypes(currentUser.userTypes)
                    : [EventAuditory.All];

                const filteredEvents = eventsList.results.filter((event) =>
                    allowedAuditories.includes(event.auditory),
                );

                const eventsWithPictures = await Promise.all(
                    filteredEvents.map(async (event) => {
                        if (!event.picture) {
                            return {
                                ...event,
                                pictureSrc: null,
                            };
                        }

                        try {
                            const pictureBlob = await fileRepository.download(event.picture.id);
                            const pictureSrc = URL.createObjectURL(pictureBlob);

                            pictureObjectUrls.push(pictureSrc);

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

                if (!isCancelled) {
                    setEvents(eventsWithPictures);
                    setPaginationMeta(eventsList.meta);
                }
            } catch {
                if (!isCancelled) {
                    setEvents([]);
                    setPaginationMeta(null);
                    setHasError(true);

                    showToast({
                        type: 'error',
                        message: t('loadError'),
                    });
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        }

        void loadEvents();

        return () => {
            isCancelled = true;
            pictureObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
        };
    }, [
        currentUserStore,
        eventDate,
        eventRepository,
        fileRepository,
        isAuthenticated,
        name,
        page,
        profileRepository,
        showToast,
        t,
    ]);

    return (
        <section className={styles.eventsPage}>
            <header className={styles.eventsPage__header}>
                <h1 className={styles.eventsPage__title}>{t('title')}</h1>

                <nav className={styles.eventsPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.eventsPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.eventsPage__breadcrumbSeparator}>/</span>

                    <Link
                        aria-current="page"
                        className={styles.eventsPage__breadcrumbCurrent}
                        href="/events"
                    >
                        {t('title')}
                    </Link>
                </nav>
            </header>

            <EventsSearchForm
                key={`${name}-${eventDate}`}
                calendarLabel={t('calendar')}
                clearDateLabel={t('clearDate')}
                dateLabel={t('eventDate')}
                datePickerLocale={datePickerLocale}
                datePlaceholder={t('eventDatePlaceholder')}
                initialDate={eventDate}
                initialName={name}
                nameLabel={t('eventName')}
                searchLabel={t('submitSearch')}
                title={t('searchTitle')}
                onSubmit={handleSearchSubmit}
            />

            {isLoading && <EventsPageSkeleton />}

            {!isLoading && hasError && (
                <p className={styles.eventsPage__message}>{t('loadError')}</p>
            )}

            {!isLoading && !hasError && events.length === 0 && (
                <p className={styles.eventsPage__message}>{t('empty')}</p>
            )}

            {!isLoading && !hasError && events.length > 0 && (
                <>
                    <EventsList emptyValue="—" events={events} />

                    {paginationMeta && (
                        <Pagination
                            meta={paginationMeta}
                            nextLabel={t('nextPage')}
                            pageLabel={t('page')}
                            previousLabel={t('previousPage')}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}
        </section>
    );
}
