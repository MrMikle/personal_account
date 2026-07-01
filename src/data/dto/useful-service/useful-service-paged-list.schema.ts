import { createPagedListDtoSchema } from '../common';

import { usefulServiceDtoSchema } from './useful-service.schema';

export const usefulServiceDtoPagedListSchema = createPagedListDtoSchema(usefulServiceDtoSchema);
