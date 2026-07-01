import type { z } from 'zod';

import { eventEditStatusDtoSchema } from './event-edit-status.schema';

export type EventEditStatusDto = z.infer<typeof eventEditStatusDtoSchema>;
