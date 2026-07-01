import { z } from 'zod';

import { fileExtensionDtoSchema } from './file-extension.schema';

export const fileDtoSchema = z.object({
    id: z.uuid(),
    name: z.string().nullable(),
    extension: fileExtensionDtoSchema,
    size: z.number().int().nonnegative(),
});
