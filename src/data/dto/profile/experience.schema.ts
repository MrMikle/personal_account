import { z } from 'zod';

export const experienceDtoSchema = z.object({
    id: z.uuid(),
    years: z.number().int(),
    months: z.number().int(),
    type: z.string().nullable(),
});
