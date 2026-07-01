import type { z } from 'zod';

import { eventDtoSchema } from './event.schema';

export type EventDto = z.infer<typeof eventDtoSchema>;
