import type { z } from 'zod';

import { avatarUpdateDtoSchema } from './avatar-update.schema';

export type AvatarUpdateDto = z.infer<typeof avatarUpdateDtoSchema>;
