import type { PaginationMeta } from '@/domain/common';

import type { PagedListMetaDataDto } from '@/data/dto/common';

export function mapPagedListMetaDataDtoToPaginationMeta(dto: PagedListMetaDataDto): PaginationMeta {
    return {
        pageCount: dto.pageCount,
        totalItemCount: dto.totalItemCount,
        pageNumber: dto.pageNumber,
        pageSize: dto.pageSize,
        hasPreviousPage: dto.hasPreviousPage,
        hasNextPage: dto.hasNextPage,
        isFirstPage: dto.isFirstPage,
        isLastPage: dto.isLastPage,
        firstItemOnPage: dto.firstItemOnPage,
        lastItemOnPage: dto.lastItemOnPage,
    };
}
