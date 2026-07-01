import type { z } from 'zod';

import { eventTypeDtoSchema } from './event-type.schema';

export type EventTypeDto = z.infer<typeof eventTypeDtoSchema>;
