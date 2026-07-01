import { z } from 'zod';

import { eventStatusDtoSchema } from './event-status.schema';

export const eventEditStatusDtoSchema = z.object({
    id: z.uuid(),
    newStatus: eventStatusDtoSchema,
});
