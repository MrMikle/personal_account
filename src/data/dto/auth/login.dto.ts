import type { z } from 'zod';

import { loginDtoSchema } from './login.schema';

export type LoginDto = z.infer<typeof loginDtoSchema>;
