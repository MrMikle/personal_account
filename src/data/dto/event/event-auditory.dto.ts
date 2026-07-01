import type { z } from 'zod';

import { eventAuditoryDtoSchema } from './event-auditory.schema';

export type EventAuditoryDto = z.infer<typeof eventAuditoryDtoSchema>;
