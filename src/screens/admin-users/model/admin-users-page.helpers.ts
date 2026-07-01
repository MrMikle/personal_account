import type { ReadonlyURLSearchParams } from 'next/navigation';

import type { ProfileShort } from '@/domain/user';

export const DEFAULT_ADMIN_USERS_PAGE = 1;
export const ADMIN_USERS_PAGE_SIZE = 9;

export const ADMIN_USERS_ALPHABET = [
    'А',
    'Б',
    'В',
    'Г',
    'Д',
    'Е',
    'Ё',
    'Ж',
    'З',
    'И',
    'Й',
    'К',
    'Л',
    'М',
    'Н',
    'О',
    'П',
    'Р',
    'С',
    'Т',
    'У',
    'Ф',
    'Х',
    'Ц',
    'Ч',
    'Ш',
    'Щ',
    'Э',
    'Ю',
    'Я',
];

export const ADMIN_USERS_ALPHABET_COLLAPSED_LABEL = 'А — Я';

type HttpLikeError = Error & {
    name: 'HttpError';
    status?: number;
};

function isHttpLikeError(error: unknown): error is HttpLikeError {
    return error instanceof Error && error.name === 'HttpError';
}

export function getPositiveIntegerSearchParam(value: string | null, fallback: number) {
    const parsedValue = Number(value);

    if (!Number.isInteger(parsedValue) || parsedValue < 1) {
        return fallback;
    }

    return parsedValue;
}

export function getFullName(user: ProfileShort, fallback: string) {
    const fullName = [user.lastName, user.firstName, user.patronymic]
        .map((value) => value?.trim())
        .filter(Boolean)
        .join(' ');

    return fullName || fallback;
}

export function formatDate(value: string | null | undefined, locale: string, fallback: string) {
    if (!value) {
        return fallback;
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return fallback;
    }

    return new Intl.DateTimeFormat(locale, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(date);
}

export function getAdminUsersPathWithSearchParams({
    filterLastName,
    name,
    page,
    pathname,
    searchParams,
}: {
    filterLastName?: string;
    name?: string;
    page?: number;
    pathname: string;
    searchParams: ReadonlyURLSearchParams;
}) {
    const nextSearchParams = new URLSearchParams(searchParams.toString());

    if (name !== undefined) {
        const normalizedName = name.trim();

        if (normalizedName) {
            nextSearchParams.set('name', normalizedName);
        } else {
            nextSearchParams.delete('name');
        }
    }

    if (filterLastName !== undefined) {
        if (filterLastName) {
            nextSearchParams.set('filterLastName', filterLastName);
        } else {
            nextSearchParams.delete('filterLastName');
        }
    }

    if (page !== undefined) {
        nextSearchParams.set('page', String(page));
    }

    const queryString = nextSearchParams.toString();

    return queryString ? `${pathname}?${queryString}` : pathname;
}

export function getSafeToastErrorMessage({
    error,
    fallback,
    forbiddenFallback,
}: {
    error: unknown;
    fallback: string;
    forbiddenFallback: string;
}) {
    if (!isHttpLikeError(error)) {
        return fallback;
    }

    if (error.status === 403) {
        return forbiddenFallback;
    }

    return error.message || fallback;
}
