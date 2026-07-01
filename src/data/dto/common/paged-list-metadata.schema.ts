import { z } from 'zod';

export const pagedListMetaDataDtoSchema = z.object({
    pageCount: z.number().int(),
    totalItemCount: z.number().int(),
    pageNumber: z.number().int(),
    pageSize: z.number().int(),
    hasPreviousPage: z.boolean(),
    hasNextPage: z.boolean(),
    isFirstPage: z.boolean(),
    isLastPage: z.boolean(),
    firstItemOnPage: z.number().int(),
    lastItemOnPage: z.number().int(),
});
