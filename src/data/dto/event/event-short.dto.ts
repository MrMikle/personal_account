import type { z } from 'zod';

import { eventShortDtoSchema } from './event-short.schema';

export type EventShortDto = z.infer<typeof eventShortDtoSchema>;
