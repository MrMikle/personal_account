import { z } from 'zod';

export const profileShortDtoSchema = z.object({
    id: z.string(),
    email: z.string().nullable(),
    lastName: z.string().nullable(),
    firstName: z.string().nullable(),
    patronymic: z.string().nullable(),
    birthDate: z.iso.date(),
});
