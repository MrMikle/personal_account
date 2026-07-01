import type { PaginationItem } from './useful-services-page.types';

const MAX_SIMPLE_PAGES_COUNT = 7;
const EDGE_PAGES_COUNT = 5;

export function formatNullableText(value: string | number | null | undefined, fallback: string) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }

    return String(value);
}

export function getPaginationItems(currentPage: number, pageCount: number): PaginationItem[] {
    if (pageCount <= MAX_SIMPLE_PAGES_COUNT) {
        return Array.from({ length: pageCount }, (_, index) => index + 1);
    }

    if (currentPage <= 4) {
        return [1, 2, 3, 4, 5, 'ellipsis', pageCount];
    }

    if (currentPage >= pageCount - 3) {
        return [
            1,
            'ellipsis',
            ...Array.from({ length: EDGE_PAGES_COUNT }, (_, index) => pageCount - 4 + index),
        ];
    }

    return [1, 'ellipsis', currentPage - 1, currentPage, currentPage + 1, 'ellipsis', pageCount];
}
