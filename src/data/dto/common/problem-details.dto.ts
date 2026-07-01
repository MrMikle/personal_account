import type { z } from 'zod';

import { problemDetailsDtoSchema } from './problem-details.schema';

export type ProblemDetailsDto = z.infer<typeof problemDetailsDtoSchema>;
