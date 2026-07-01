import type { z } from 'zod';

import { eventInnerRegisterDtoSchema } from './event-inner-register.schema';

export type EventInnerRegisterDto = z.infer<typeof eventInnerRegisterDtoSchema>;
