import type { z } from 'zod';

import { contactTypeDtoSchema } from './contact-type.schema';

export type ContactTypeDto = z.infer<typeof contactTypeDtoSchema>;
