import type { z } from 'zod';

import { contactDtoSchema } from './contact.schema';

export type ContactDto = z.infer<typeof contactDtoSchema>;
