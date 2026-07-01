import { EventFormat } from '@/domain/event';

export function formatNullableText(value: string | number | null | undefined, fallback: string) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }

    return String(value);
}

export function formatEventDate(value: string | null | undefined, fallback: string) {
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

function formatEventTime(value: string | null | undefined) {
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
    return formatEventDate(firstDate, '') === formatEventDate(secondDate, '');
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

    const fromDate = formatEventDate(dateTimeFrom, fallback);
    const fromTime = isTimeFromNeeded ? formatEventTime(dateTimeFrom) : null;

    if (!dateTimeTo) {
        return fromTime ? `${fromDate} (${fromTime})` : fromDate;
    }

    const toDate = formatEventDate(dateTimeTo, fallback);
    const toTime = isTimeToNeeded ? formatEventTime(dateTimeTo) : null;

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

export function isOfflineEvent(format: EventFormat) {
    return format === EventFormat.Offline;
}

export function hasMapCoordinates(latitude: number | null, longitude: number | null) {
    return typeof latitude === 'number' && typeof longitude === 'number';
}
