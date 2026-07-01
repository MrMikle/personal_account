import { EventFormat } from '@/domain/event';

const DEFAULT_PAGE = 1;

export function getPositiveIntegerSearchParam(value: string | null, fallback = DEFAULT_PAGE) {
    const parsedValue = Number(value);

    if (!Number.isInteger(parsedValue) || parsedValue < 1) {
        return fallback;
    }

    return parsedValue;
}

export function formatNullableText(value: string | number | null | undefined, fallback: string) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }

    return String(value);
}

export function getClientTimezoneOffsetMinutes() {
    return -new Date().getTimezoneOffset();
}

export function getEventDateTimeSearchParam(date: string | null) {
    if (!date) {
        return undefined;
    }

    const isDateOnlyValue = /^\d{4}-\d{2}-\d{2}$/.test(date);

    if (!isDateOnlyValue) {
        return undefined;
    }

    return `${date}T00:00:00`;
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

function formatTime(value: string | null | undefined) {
    if (!value) {
        return null;
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    return new Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function isSameCalendarDate(firstDate: string, secondDate: string) {
    return formatDate(firstDate, '') === formatDate(secondDate, '');
}

export function formatEventPeriod(options: {
    dateTimeFrom: string | null;
    dateTimeTo: string | null;
    fallback: string;
    isTimeFromNeeded: boolean;
    isTimeToNeeded: boolean;
}) {
    const { dateTimeFrom, dateTimeTo, fallback, isTimeFromNeeded, isTimeToNeeded } = options;

    if (!dateTimeFrom) {
        return fallback;
    }

    const fromDate = formatDate(dateTimeFrom, fallback);
    const fromTime = isTimeFromNeeded ? formatTime(dateTimeFrom) : null;

    if (!dateTimeTo) {
        return fromTime ? `${fromDate} (${fromTime})` : fromDate;
    }

    const toDate = formatDate(dateTimeTo, fallback);
    const toTime = isTimeToNeeded ? formatTime(dateTimeTo) : null;

    if (isSameCalendarDate(dateTimeFrom, dateTimeTo)) {
        if (fromTime && toTime) {
            return `${fromDate} (${fromTime} - ${toTime})`;
        }

        if (fromTime) {
            return `${fromDate} (${fromTime})`;
        }

        return fromDate;
    }

    const fromPart = fromTime ? `${fromDate} (${fromTime})` : fromDate;
    const toPart = toTime ? `${toDate} (${toTime})` : toDate;

    return `${fromPart} - ${toPart}`;
}

export function getEventFormatTranslationKey(format: EventFormat) {
    return `formats.${format}` as const;
}

export function isEventFinished(dateTimeFrom: string | null, dateTimeTo: string | null) {
    const finishDateValue = dateTimeTo ?? dateTimeFrom;

    if (!finishDateValue) {
        return false;
    }

    const finishDate = new Date(finishDateValue);

    if (Number.isNaN(finishDate.getTime())) {
        return false;
    }

    return finishDate.getTime() < Date.now();
}
