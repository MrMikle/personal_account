import { z } from 'zod';

export const tokenPairDtoSchema = z.object({
    accessToken: z.string().nullable(),
    refreshToken: z.string().nullable(),
});
