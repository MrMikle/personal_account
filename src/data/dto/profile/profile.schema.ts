import { z } from 'zod';

import { fileDtoSchema } from '../file';

import { contactDtoSchema } from './contact.schema';
import { countryDtoSchema } from './country.schema';
import { genderDtoSchema } from './gender.schema';
import { userTypeDtoSchema } from './user-type.schema';

export const profileDtoSchema = z.object({
    id: z.string(),
    email: z.string().nullable(),
    lastName: z.string().nullable(),
    firstName: z.string().nullable(),
    patronymic: z.string().nullable(),
    birthDate: z.iso.date(),
    gender: genderDtoSchema,
    avatar: fileDtoSchema.nullable(),
    citizenship: countryDtoSchema.nullable(),
    address: z.string().nullable(),
    contacts: z.array(contactDtoSchema).nullable(),
    userTypes: z.array(userTypeDtoSchema).nullable(),
});
