import { z } from 'zod';

import { usefulServiceCategoryDtoSchema } from './useful-service-category.schema';

export const usefulServiceEditCreateDtoSchema = z.object({
    category: usefulServiceCategoryDtoSchema,
    title: z.string().nullable(),
    description: z.string().nullable(),
    link: z.string().nullable(),
    termsOfDisctribution: z.string().nullable(),
    logoId: z.uuid().nullable(),
});
