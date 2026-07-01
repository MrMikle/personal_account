import { z } from 'zod';

export const baseDictionaryDtoSchema = z.object({
    id: z.uuid(),
    name: z.string().nullable(),
});
