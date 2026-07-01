import type { z } from 'zod';

import { createLoginFormSchema } from './login-form.schema';

export type LoginFormValues = z.infer<ReturnType<typeof createLoginFormSchema>>;
