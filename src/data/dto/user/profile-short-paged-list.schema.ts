import { createPagedListDtoSchema } from '../common';

import { profileShortDtoSchema } from './profile-short.schema';

export const profileShortDtoPagedListSchema = createPagedListDtoSchema(profileShortDtoSchema);
