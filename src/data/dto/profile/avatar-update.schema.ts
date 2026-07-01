import { z } from 'zod';

export const avatarUpdateDtoSchema = z.object({
    fileId: z.uuid(),
});
