import type { z } from 'zod';

import { profileUpdateDtoSchema } from './profile-update.schema';

export type ProfileUpdateDto = z.infer<typeof profileUpdateDtoSchema>;
