import type { z } from 'zod';

import { refreshDtoSchema } from './refresh.schema';

export type RefreshDto = z.infer<typeof refreshDtoSchema>;
