import { z } from 'zod';

export const departmentDtoSchema = z.object({
    id: z.uuid(),
    name: z.string().nullable(),
    parentId: z.uuid().nullable(),
    email: z.string().nullable(),
});
