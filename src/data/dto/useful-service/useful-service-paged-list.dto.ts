import type { z } from 'zod';

import { usefulServiceDtoPagedListSchema } from './useful-service-paged-list.schema';

export type UsefulServiceDtoPagedList = z.infer<typeof usefulServiceDtoPagedListSchema>;
