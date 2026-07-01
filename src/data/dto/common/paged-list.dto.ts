import type { PagedListMetaDataDto } from './paged-list-metadata.dto';

export interface PagedListDto<TItemDto> {
    results: TItemDto[] | null;
    metaData: PagedListMetaDataDto;
}
