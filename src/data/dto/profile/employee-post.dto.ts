import type { z } from 'zod';

import { employeePostDtoSchema } from './employee-post.schema';

export type EmployeePostDto = z.infer<typeof employeePostDtoSchema>;
