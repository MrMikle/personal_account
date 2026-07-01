import { z } from 'zod';

import { fileDtoSchema } from '../file';

import { eventAuditoryDtoSchema } from './event-auditory.schema';
import { eventFormatDtoSchema } from './event-format.schema';
import { eventStatusDtoSchema } from './event-status.schema';
import { eventTypeDtoSchema } from './event-type.schema';

export const eventShortDtoSchema = z.object({
    id: z.uuid(),
    title: z.string().nullable(),
    description: z.string().nullable(),
    picture: fileDtoSchema.nullable(),
    isTimeFromNeeded: z.boolean(),
    dateTimeFrom: z.iso.datetime().nullable(),
    isTimeToNeeded: z.boolean(),
    dateTimeTo: z.iso.datetime().nullable(),
    type: eventTypeDtoSchema,
    format: eventFormatDtoSchema,
    auditory: eventAuditoryDtoSchema,
    status: eventStatusDtoSchema,
});
