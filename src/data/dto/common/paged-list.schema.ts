import { z } from 'zod';

import { pagedListMetaDataDtoSchema } from './paged-list-metadata.schema';

export function createPagedListDtoSchema<TItemSchema extends z.ZodType>(itemSchema: TItemSchema) {
    return z.object({
        results: z.array(itemSchema).nullable(),
        metaData: pagedListMetaDataDtoSchema,
    });
}
