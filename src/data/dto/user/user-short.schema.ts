import { z } from 'zod';

import { fileDtoSchema } from '../file';
import { genderDtoSchema } from '../profile';

export const userShortDtoSchema = z.object({
    id: z.uuid(),
    lastName: z.string().nullable(),
    firstName: z.string().nullable(),
    patronymic: z.string().nullable(),
    birthDate: z.iso.date(),
    gender: genderDtoSchema,
    email: z.string().nullable(),
    avatar: fileDtoSchema.nullable(),
});
