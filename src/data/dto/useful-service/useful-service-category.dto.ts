import type { z } from 'zod';

import { usefulServiceCategoryDtoSchema } from './useful-service-category.schema';

export type UsefulServiceCategoryDto = z.infer<typeof usefulServiceCategoryDtoSchema>;
