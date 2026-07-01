import { z } from 'zod';

export const refreshDtoSchema = z.object({
    refreshToken: z.string().min(1),
});
