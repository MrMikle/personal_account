import type { z } from 'zod';

import { eventParticipantTypeDtoSchema } from './event-participant-type.schema';

export type EventParticipantTypeDto = z.infer<typeof eventParticipantTypeDtoSchema>;
