import type { z } from 'zod';

import { eventEditDtoSchema } from './event-edit.schema';

export type EventEditDto = z.infer<typeof eventEditDtoSchema>;
