import type { z } from 'zod';

import { pagedListMetaDataDtoSchema } from './paged-list-metadata.schema';

export type PagedListMetaDataDto = z.infer<typeof pagedListMetaDataDtoSchema>;
