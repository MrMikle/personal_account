import type { UserListParams } from '@/domain/user';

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

export function mapUserListParamsToSearchParams(params: UserListParams): URLSearchParams {
    const searchParams = new URLSearchParams();

    appendOptionalStringParam(searchParams, 'email', params.email);
    appendOptionalStringParam(searchParams, 'name', params.name);
    appendOptionalStringParam(searchParams, 'filterLastName', params.filterLastName);

    searchParams.set('page', params.page.toString());
    searchParams.set('pageSize', params.pageSize.toString());

    return searchParams;
}
