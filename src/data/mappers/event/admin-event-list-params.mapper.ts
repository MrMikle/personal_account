import type { AdminEventListParams } from '@/domain/event';

import { mapEventFormatToEventFormatDto } from './event-format.mapper';
import { mapEventStatusToEventStatusDto } from './event-status.mapper';
import { mapEventTypeToEventTypeDto } from './event-type.mapper';

function appendOptionalStringParam(
    searchParams: URLSearchParams,
    key: string,
    value: string | undefined,
): void {
    const normalizedValue = value?.trim();

    if (normalizedValue) {
        searchParams.set(key, normalizedValue);
    }
}

export function mapAdminEventListParamsToSearchParams(
    params: AdminEventListParams,
): URLSearchParams {
    const searchParams = new URLSearchParams();

    if (params.status) {
        searchParams.set('status', mapEventStatusToEventStatusDto(params.status));
    }

    if (params.eventType) {
        searchParams.set('eventType', mapEventTypeToEventTypeDto(params.eventType));
    }

    appendOptionalStringParam(searchParams, 'name', params.name);

    if (params.eventFormat) {
        searchParams.set('format', mapEventFormatToEventFormatDto(params.eventFormat));
    }

    appendOptionalStringParam(searchParams, 'eventDate', params.eventDate);

    searchParams.set('timezoneOffset', params.timezoneOffset.toString());
    searchParams.set('page', params.page.toString());
    searchParams.set('pageSize', params.pageSize.toString());

    return searchParams;
}
