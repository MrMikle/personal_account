import type { z } from 'zod';

import { eventFormatDtoSchema } from './event-format.schema';

export type EventFormatDto = z.infer<typeof eventFormatDtoSchema>;
