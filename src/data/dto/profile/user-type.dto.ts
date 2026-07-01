import type { z } from 'zod';

import { userTypeDtoSchema } from './user-type.schema';

export type UserTypeDto = z.infer<typeof userTypeDtoSchema>;
