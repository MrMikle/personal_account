import type { z } from 'zod';

import { profileShortDtoSchema } from './profile-short.schema';

export type ProfileShortDto = z.infer<typeof profileShortDtoSchema>;
