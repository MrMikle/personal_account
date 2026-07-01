import type { z } from 'zod';

import { eventCreateDtoSchema } from './event-create.schema';

export type EventCreateDto = z.infer<typeof eventCreateDtoSchema>;
