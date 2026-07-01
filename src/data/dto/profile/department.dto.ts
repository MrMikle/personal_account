import type { z } from 'zod';

import { departmentDtoSchema } from './department.schema';

export type DepartmentDto = z.infer<typeof departmentDtoSchema>;
