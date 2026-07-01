import { z } from 'zod';

import { fileDtoSchema } from '../file';
import { userShortDtoSchema } from '../user';

import { eventAuditoryDtoSchema } from './event-auditory.schema';
import { eventFormatDtoSchema } from './event-format.schema';
import { eventParticipantDtoSchema } from './event-participant.schema';
import { eventStatusDtoSchema } from './event-status.schema';
import { eventTypeDtoSchema } from './event-type.schema';

export const eventDtoSchema = z.object({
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
    link: z.string().nullable(),
    addressName: z.string().nullable(),
    latitude: z.number().nullable(),
    longitude: z.number().nullable(),
    isRegistrationRequired: z.boolean(),
    registrationLastDate: z.iso.datetime().nullable(),
    isDigestNeeded: z.boolean().optional(),
    notificationText: z.string().nullable().optional(),
    digestText: z.string().nullable().optional(),
    author: userShortDtoSchema.nullable().optional(),
    participants: z.array(eventParticipantDtoSchema).nullable().optional(),
});
