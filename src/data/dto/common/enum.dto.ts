import type { z } from 'zod';

import { enumDtoSchema } from './enum.schema';

export type EnumDto = z.infer<typeof enumDtoSchema>;
