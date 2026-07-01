import type { z } from 'zod';

import { eventExternalRegisterDtoSchema } from './event-external-register.schema';

export type EventExternalRegisterDto = z.infer<typeof eventExternalRegisterDtoSchema>;
