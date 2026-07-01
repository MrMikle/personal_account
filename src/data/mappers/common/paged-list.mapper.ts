import type { PagedList } from '@/domain/common';

import type { PagedListDto } from '@/data/dto/common';

import { mapPagedListMetaDataDtoToPaginationMeta } from './pagination-meta.mapper';

export function mapPagedListDtoToPagedList<TItemDto, TItem>(
    dto: PagedListDto<TItemDto>,
    mapItem: (itemDto: TItemDto) => TItem,
): PagedList<TItem> {
    return {
        results: (dto.results ?? []).map(mapItem),
        meta: mapPagedListMetaDataDtoToPaginationMeta(dto.metaData),
    };
}
