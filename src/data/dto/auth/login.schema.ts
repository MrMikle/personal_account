import { z } from 'zod';

export const loginDtoSchema = z.object({
    email: z.email().nullable(),
    password: z.string().nullable(),
    rememberMe: z.boolean(),
});
