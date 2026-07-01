import type { z } from 'zod';

import { tokenPairDtoSchema } from './token-pair.schema';

export type TokenPairDto = z.infer<typeof tokenPairDtoSchema>;
