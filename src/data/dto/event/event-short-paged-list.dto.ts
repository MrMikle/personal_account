import type { z } from 'zod';

import { eventShortDtoPagedListSchema } from './event-short-paged-list.schema';

export type EventShortDtoPagedList = z.infer<typeof eventShortDtoPagedListSchema>;
