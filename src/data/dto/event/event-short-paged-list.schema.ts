import { createPagedListDtoSchema } from '../common';

import { eventShortDtoSchema } from './event-short.schema';

export const eventShortDtoPagedListSchema = createPagedListDtoSchema(eventShortDtoSchema);
