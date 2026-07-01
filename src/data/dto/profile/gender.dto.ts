import type { z } from 'zod';

import { genderDtoSchema } from './gender.schema';

export type GenderDto = z.infer<typeof genderDtoSchema>;
