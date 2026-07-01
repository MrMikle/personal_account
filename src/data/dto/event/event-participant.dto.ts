import type { z } from 'zod';

import { eventParticipantDtoSchema } from './event-participant.schema';

export type EventParticipantDto = z.infer<typeof eventParticipantDtoSchema>;
