import { z } from 'zod';

export const enumDtoSchema = z.object({
    value: z.number().int(),
    name: z.string().nullable(),
    displayName: z.string().nullable(),
});
