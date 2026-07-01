import type { z } from 'zod';

import { profileDtoSchema } from './profile.schema';

export type ProfileDto = z.infer<typeof profileDtoSchema>;
