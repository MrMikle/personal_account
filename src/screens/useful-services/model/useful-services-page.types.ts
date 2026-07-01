import type { UsefulService } from '@/domain/useful-service';

export type UsefulServiceListItem = UsefulService & {
    logoSrc: string | null;
};

export type PaginationItem = number | 'ellipsis';
