import { z } from 'zod';

export const countryDtoSchema = z.object({
    id: z.uuid(),
    name: z.string().nullable(),
    code: z.string().nullable(),
});
