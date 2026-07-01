import { z } from 'zod';

import { genderDtoSchema } from './gender.schema';

export const profileUpdateDtoSchema = z.object({
    lastName: z.string().nullable(),
    firstName: z.string().nullable(),
    patronymic: z.string().nullable(),
    birthDate: z.iso.date(),
    gender: genderDtoSchema,
});
