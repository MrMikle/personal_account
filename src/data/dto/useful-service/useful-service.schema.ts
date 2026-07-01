import { z } from 'zod';

import { fileDtoSchema } from '../file';

import { usefulServiceCategoryDtoSchema } from './useful-service-category.schema';

export const usefulServiceDtoSchema = z.object({
    id: z.uuid(),
    category: usefulServiceCategoryDtoSchema,
    title: z.string().nullable(),
    description: z.string().nullable(),
    link: z.string().nullable(),
    termsOfDisctribution: z.string().nullable(),
    logo: fileDtoSchema.nullable(),
});
