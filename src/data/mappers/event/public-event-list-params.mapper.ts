import type { PublicEventListParams } from '@/domain/event';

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

export function mapPublicEventListParamsToSearchParams(
    params: PublicEventListParams,
): URLSearchParams {
    const searchParams = new URLSearchParams();

    appendOptionalStringParam(searchParams, 'name', params.name);
    appendOptionalStringParam(searchParams, 'eventDate', params.eventDate);

    searchParams.set('timezoneOffset', params.timezoneOffset.toString());
    searchParams.set('page', params.page.toString());
    searchParams.set('pageSize', params.pageSize.toString());

    return searchParams;
}
