import type { z } from 'zod';

import { usefulServiceEditCreateDtoSchema } from './useful-service-edit-create.schema';

export type UsefulServiceEditCreateDto = z.infer<typeof usefulServiceEditCreateDtoSchema>;
