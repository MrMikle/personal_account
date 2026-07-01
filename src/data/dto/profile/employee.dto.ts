import type { z } from 'zod';

import { employeeDtoSchema } from './employee.schema';

export type EmployeeDto = z.infer<typeof employeeDtoSchema>;
