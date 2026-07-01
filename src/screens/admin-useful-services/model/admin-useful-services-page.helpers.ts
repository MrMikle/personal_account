import type { ReadonlyURLSearchParams } from 'next/navigation';

import { type UsefulService, UsefulServiceCategory } from '@/domain/useful-service';

export const DEFAULT_ADMIN_USEFUL_SERVICES_PAGE = 1;
export const ADMIN_USEFUL_SERVICES_PAGE_SIZE = 4;

export const ADMIN_USEFUL_SERVICE_CATEGORY_OPTIONS = [
    UsefulServiceCategory.ForAll,
    UsefulServiceCategory.Students,
    UsefulServiceCategory.Employees,
];

export type AdminUsefulServiceListItem = UsefulService & {
    logoSrc: string | null;
};

export function formatNullableText(value: string | number | null | undefined, fallback: string) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }

    return String(value);
}

export function getPositiveIntegerSearchParam(value: string | null, fallback: number) {
    const parsedValue = Number(value);

    if (!Number.isInteger(parsedValue) || parsedValue < 1) {
        return fallback;
    }

    return parsedValue;
}

export function getAdminUsefulServicesPathWithSearchParams({
    page,
    pageSize,
    pathname,
    searchParams,
}: {
    page?: number;
    pageSize?: number;
    pathname: string;
    searchParams: ReadonlyURLSearchParams;
}) {
    const nextSearchParams = new URLSearchParams(searchParams.toString());

    if (page !== undefined) {
        nextSearchParams.set('page', String(page));
    }

    if (pageSize !== undefined) {
        nextSearchParams.set('pageSize', String(pageSize));
    }

    const queryString = nextSearchParams.toString();

    return queryString ? `${pathname}?${queryString}` : pathname;
}
