import { z } from 'zod';

export const eventInnerRegisterDtoSchema = z.object({
    eventId: z.uuid(),
});
