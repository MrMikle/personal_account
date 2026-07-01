import type { z } from 'zod';

import { experienceDtoSchema } from './experience.schema';

export type ExperienceDto = z.infer<typeof experienceDtoSchema>;
