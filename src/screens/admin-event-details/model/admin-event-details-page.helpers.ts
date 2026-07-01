import { EventFormat, type EventParticipant, EventParticipantType } from '@/domain/event';

export const ADMIN_EVENT_PARTICIPANTS_PAGE_SIZE = 8;

export type AdminEventParticipantsTab = EventParticipantType.Inner | EventParticipantType.External;

export type AdminEventParticipantsPaginationMeta = {
    pageCount: number;
    pageNumber: number;
    isFirstPage: boolean;
    isLastPage: boolean;
};

export function formatNullableText(value: string | number | null | undefined, fallback: string) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }

    return String(value);
}

export function formatBooleanValue(value: boolean, yesLabel: string, noLabel: string) {
    return value ? yesLabel : noLabel;
}

export function formatPersonName(
    person:
        | {
              firstName: string | null;
              lastName: string | null;
              patronymic: string | null;
          }
        | null
        | undefined,
    fallback: string,
) {
    if (!person) {
        return fallback;
    }

    const fullName = [person.lastName, person.firstName, person.patronymic]
        .filter(Boolean)
        .join(' ')
        .trim();

    return fullName || fallback;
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

function formatDateWithOptionalTime(dateTime: string, isTimeNeeded: boolean, fallback: string) {
    const date = formatEventDate(dateTime, fallback);
    const time = isTimeNeeded ? formatEventTime(dateTime) : null;

    return time ? `${date} ${time}` : date;
}

export function formatEventDatePeriod({
    dateTimeFrom,
    dateTimeTo,
    fallback,
    isTimeFromNeeded,
    isTimeToNeeded,
}: {
    dateTimeFrom: string | null;
    dateTimeTo: string | null;
    fallback: string;
    isTimeFromNeeded: boolean;
    isTimeToNeeded: boolean;
}) {
    if (!dateTimeFrom) {
        return fallback;
    }

    if (!dateTimeTo) {
        return formatDateWithOptionalTime(dateTimeFrom, isTimeFromNeeded, fallback);
    }

    if (isSameCalendarDate(dateTimeFrom, dateTimeTo)) {
        const date = formatEventDate(dateTimeFrom, fallback);
        const fromTime = isTimeFromNeeded ? formatEventTime(dateTimeFrom) : null;
        const toTime = isTimeToNeeded ? formatEventTime(dateTimeTo) : null;

        if (fromTime && toTime) {
            return `${date} ${fromTime} - ${toTime}`;
        }

        if (fromTime) {
            return `${date} ${fromTime}`;
        }

        if (toTime) {
            return `${date} ${toTime}`;
        }

        return date;
    }

    const fromPart = formatDateWithOptionalTime(dateTimeFrom, isTimeFromNeeded, fallback);
    const toPart = formatDateWithOptionalTime(dateTimeTo, isTimeToNeeded, fallback);

    return `${fromPart} - ${toPart}`;
}

export function hasMapCoordinates(latitude: number | null, longitude: number | null) {
    return typeof latitude === 'number' && typeof longitude === 'number';
}

export function isOfflineEvent(format: EventFormat) {
    return format === EventFormat.Offline;
}

export function splitParticipantsByType(participants: EventParticipant[]) {
    return {
        [EventParticipantType.Inner]: participants.filter(
            (participant) => participant.participantType === EventParticipantType.Inner,
        ),
        [EventParticipantType.External]: participants.filter(
            (participant) => participant.participantType === EventParticipantType.External,
        ),
    };
}

export function getParticipantPaginationMeta(
    currentPage: number,
    participantsCount: number,
    pageSize = ADMIN_EVENT_PARTICIPANTS_PAGE_SIZE,
): AdminEventParticipantsPaginationMeta {
    const pageCount = Math.max(Math.ceil(participantsCount / pageSize), 1);
    const safePage = Math.min(Math.max(currentPage, 1), pageCount);

    return {
        pageCount,
        pageNumber: safePage,
        isFirstPage: safePage === 1,
        isLastPage: safePage === pageCount,
    };
}

export function getPaginatedParticipants(
    participants: EventParticipant[],
    page: number,
    pageSize = ADMIN_EVENT_PARTICIPANTS_PAGE_SIZE,
) {
    const startIndex = (page - 1) * pageSize;

    return participants.slice(startIndex, startIndex + pageSize);
}
