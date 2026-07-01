import { z } from 'zod';

import { educationEntryDtoSchema } from './education-entry.schema';

export const studentDtoSchema = z.object({
    id: z.uuid(),
    educationEntries: z.array(educationEntryDtoSchema).nullable(),
});
