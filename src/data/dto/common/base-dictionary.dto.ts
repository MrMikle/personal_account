import type { z } from 'zod';

import { baseDictionaryDtoSchema } from './base-dictionary.schema';

export type BaseDictionaryDto = z.infer<typeof baseDictionaryDtoSchema>;
