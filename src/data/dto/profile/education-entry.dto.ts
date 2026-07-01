import type { z } from 'zod';

import { educationEntryDtoSchema } from './education-entry.schema';

export type EducationEntryDto = z.infer<typeof educationEntryDtoSchema>;
