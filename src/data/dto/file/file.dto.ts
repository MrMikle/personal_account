import type { z } from 'zod';

import { fileDtoSchema } from './file.schema';

export type FileDto = z.infer<typeof fileDtoSchema>;
