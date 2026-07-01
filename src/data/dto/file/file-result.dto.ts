import type { z } from 'zod';

import { fileResultDtoSchema } from './file-result.schema';

export type FileResultDto = z.infer<typeof fileResultDtoSchema>;
