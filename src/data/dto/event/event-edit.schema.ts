import { z } from 'zod';

import { eventAuditoryDtoSchema } from './event-auditory.schema';
import { eventFormatDtoSchema } from './event-format.schema';
import { eventTypeDtoSchema } from './event-type.schema';

export const eventEditDtoSchema = z.object({
    title: z.string().nullable(),
    description: z.string().nullable(),
    digestText: z.string().nullable(),
    pictureId: z.uuid().nullable(),
    isTimeFromNeeded: z.boolean(),
    dateTimeFrom: z.iso.datetime(),
    isTimeToNeeded: z.boolean(),
    dateTimeTo: z.iso.datetime().nullable(),
    link: z.string().nullable(),
    addressName: z.string().nullable(),
    latitude: z.number().nullable(),
    longitude: z.number().nullable(),
    isRegistrationRequired: z.boolean(),
    registrationLastDate: z.iso.datetime().nullable(),
    isDigestNeeded: z.boolean(),
    notificationText: z.string().nullable(),
    type: eventTypeDtoSchema,
    format: eventFormatDtoSchema,
    auditory: eventAuditoryDtoSchema,
    id: z.uuid(),
});
