import type { z } from 'zod';

import { fileExtensionDtoSchema } from './file-extension.schema';

export type FileExtensionDto = z.infer<typeof fileExtensionDtoSchema>;
