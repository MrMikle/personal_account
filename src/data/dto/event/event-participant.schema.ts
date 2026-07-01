import { z } from 'zod';

import { userShortDtoSchema } from '../user';

import { eventParticipantTypeDtoSchema } from './event-participant-type.schema';

export const eventParticipantDtoSchema = z.object({
    id: z.uuid(),
    user: userShortDtoSchema.nullable(),
    email: z.string().nullable(),
    name: z.string().nullable(),
    phone: z.string().nullable(),
    additionalInfo: z.string().nullable(),
    participantType: eventParticipantTypeDtoSchema,
});
