import type { PaginationMeta } from './pagination-meta';

export interface PagedList<T> {
    results: T[];
    meta: PaginationMeta;
}
