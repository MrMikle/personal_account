import { EventAuditory, EventFormat, EventStatus, EventType } from '@/domain/event';

import type { AdminEventListItem, AdminEventsFilterValues } from './admin-events-page.types';

export const DEFAULT_ADMIN_EVENTS_PAGE = 1;
export const ADMIN_EVENTS_PAGE_SIZE = 5;

export const ADMIN_EVENT_STATUS_OPTIONS = [
    EventStatus.Actual,
    EventStatus.Finished,
    EventStatus.Archive,
    EventStatus.Draft,
] as const;

export const ADMIN_EVENT_TYPE_OPTIONS = [EventType.Open, EventType.Close] as const;

export const ADMIN_EVENT_FORMAT_OPTIONS = [EventFormat.Offline, EventFormat.Online] as const;

export const ADMIN_EVENT_AUDITORY_OPTIONS = [
    EventAuditory.All,
    EventAuditory.Students,
    EventAuditory.Employees,
] as const;

export type AdminEventStatusView = EventStatus | 'InProcess';

function isOneOf<T extends string>(value: string | null, values: readonly T[]): value is T {
    return Boolean(value && values.includes(value as T));
}

export function getPositiveIntegerSearchParam(value: string | null, fallback: number) {
    const parsedValue = Number(value);

    if (!Number.isInteger(parsedValue) || parsedValue < 1) {
        return fallback;
    }

    return parsedValue;
}

export function getAdminEventStatusSearchParam(value: string | null) {
    return isOneOf(value, ADMIN_EVENT_STATUS_OPTIONS) ? value : undefined;
}

export function getAdminEventTypeSearchParam(value: string | null) {
    return isOneOf(value, ADMIN_EVENT_TYPE_OPTIONS) ? value : undefined;
}

export function getAdminEventFormatSearchParam(value: string | null) {
    return isOneOf(value, ADMIN_EVENT_FORMAT_OPTIONS) ? value : undefined;
}

export function getClientTimezoneOffsetMinutes() {
    return -new Date().getTimezoneOffset();
}

export function getEventDateTimeSearchParam(date: string) {
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return undefined;
    }

    return `${date}T00:00:00`;
}

function setOptionalStringParam(searchParams: URLSearchParams, key: string, value: string) {
    const normalizedValue = value.trim();

    if (normalizedValue) {
        searchParams.set(key, normalizedValue);
    } else {
        searchParams.delete(key);
    }
}

function setOptionalParam(searchParams: URLSearchParams, key: string, value: string) {
    if (value) {
        searchParams.set(key, value);
    } else {
        searchParams.delete(key);
    }
}

export function getAdminEventsPathWithSearchParams({
    filters,
    page,
    pathname,
    searchParams,
}: {
    filters?: AdminEventsFilterValues;
    page?: number;
    pathname: string;
    searchParams: URLSearchParams;
}) {
    const nextSearchParams = new URLSearchParams(searchParams.toString());

    if (filters) {
        setOptionalStringParam(nextSearchParams, 'name', filters.name);
        setOptionalParam(nextSearchParams, 'status', filters.status);
        setOptionalParam(nextSearchParams, 'eventType', filters.eventType);
        setOptionalParam(nextSearchParams, 'format', filters.eventFormat);
        setOptionalParam(nextSearchParams, 'eventDate', filters.eventDate);
    }

    if (page !== undefined) {
        if (page > DEFAULT_ADMIN_EVENTS_PAGE) {
            nextSearchParams.set('page', String(page));
        } else {
            nextSearchParams.delete('page');
        }
    }

    const nextSearch = nextSearchParams.toString();

    return nextSearch ? `${pathname}?${nextSearch}` : pathname;
}

export function formatNullableText(value: string | number | null | undefined, fallback: string) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }

    return String(value);
}

function formatDate(value: string | null | undefined, fallback: string) {
    if (!value) {
        return fallback;
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return fallback;
    }

    return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(date);
}

export function formatEventTime(value: string | null | undefined, fallback: string) {
    if (!value) {
        return fallback;
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return fallback;
    }

    return new Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function isSameCalendarDate(firstDate: string, secondDate: string) {
    return formatDate(firstDate, '') === formatDate(secondDate, '');
}

export function formatEventDatePeriod({
    dateTimeFrom,
    dateTimeTo,
    fallback,
}: {
    dateTimeFrom: string | null;
    dateTimeTo: string | null;
    fallback: string;
}) {
    if (!dateTimeFrom) {
        return fallback;
    }

    const fromDate = formatDate(dateTimeFrom, fallback);

    if (!dateTimeTo) {
        return fromDate;
    }

    const toDate = formatDate(dateTimeTo, fallback);

    if (isSameCalendarDate(dateTimeFrom, dateTimeTo)) {
        return fromDate;
    }

    return `${fromDate} - ${toDate}`;
}

export function shouldShowEventTimeRow(event: AdminEventListItem) {
    return Boolean(
        (event.isTimeFromNeeded && event.dateTimeFrom) ||
        (event.isTimeToNeeded && event.dateTimeTo),
    );
}

export function getAdminEventStatusView(event: AdminEventListItem): AdminEventStatusView {
    if (event.status !== EventStatus.Actual || !event.dateTimeFrom) {
        return event.status;
    }

    const now = Date.now();
    const startDate = new Date(event.dateTimeFrom);
    const endDate = event.dateTimeTo ? new Date(event.dateTimeTo) : null;

    if (Number.isNaN(startDate.getTime())) {
        return event.status;
    }

    if (endDate && Number.isNaN(endDate.getTime())) {
        return event.status;
    }

    const hasStarted = startDate.getTime() <= now;
    const hasNotEnded = !endDate || endDate.getTime() >= now;

    return hasStarted && hasNotEnded ? 'InProcess' : event.status;
}
