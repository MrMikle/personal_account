import type { z } from 'zod';

import { studentDtoSchema } from './student.schema';

export type StudentDto = z.infer<typeof studentDtoSchema>;
