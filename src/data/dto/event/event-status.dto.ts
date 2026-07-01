import type { z } from 'zod';

import { eventStatusDtoSchema } from './event-status.schema';

export type EventStatusDto = z.infer<typeof eventStatusDtoSchema>;
