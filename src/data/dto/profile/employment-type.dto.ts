import type { z } from 'zod';

import { employmentTypeDtoSchema } from './employment-type.schema';

export type EmploymentTypeDto = z.infer<typeof employmentTypeDtoSchema>;
