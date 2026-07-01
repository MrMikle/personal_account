import { z } from 'zod';

import { contactTypeDtoSchema } from './contact-type.schema';

export const contactDtoSchema = z.object({
    value: z.string().nullable(),
    type: contactTypeDtoSchema,
});
