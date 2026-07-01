import type { z } from 'zod';

import { loginResultDtoSchema } from './login-result.schema';

export type LoginResultDto = z.infer<typeof loginResultDtoSchema>;
