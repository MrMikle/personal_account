import type { z } from 'zod';

import { profileShortDtoPagedListSchema } from './profile-short-paged-list.schema';

export type ProfileShortPagedListDto = z.infer<typeof profileShortDtoPagedListSchema>;
