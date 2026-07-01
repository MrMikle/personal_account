import type { z } from 'zod';

import { usefulServiceDtoSchema } from './useful-service.schema';

export type UsefulServiceDto = z.infer<typeof usefulServiceDtoSchema>;
