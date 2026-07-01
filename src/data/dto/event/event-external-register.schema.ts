import { z } from 'zod';

export const eventExternalRegisterDtoSchema = z.object({
    eventId: z.uuid(),
    name: z.string().nullable(),
    email: z.string().nullable(),
    phone: z.string().nullable(),
    additionalInfo: z.string().nullable(),
});
