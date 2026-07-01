import type { z } from 'zod';

import { userShortDtoSchema } from './user-short.schema';

export type UserShortDto = z.infer<typeof userShortDtoSchema>;
