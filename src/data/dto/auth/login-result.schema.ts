import { z } from 'zod';

export const loginResultDtoSchema = z.object({
    accessToken: z.string().nullable(),
    refreshToken: z.string().nullable(),
    loginSucceeded: z.boolean(),
});
