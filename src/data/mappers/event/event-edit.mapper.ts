import type { EventEditData } from '@/domain/event';

import type { EventEditDto } from '@/data/dto/event';

import { mapEventAuditoryToEventAuditoryDto } from './event-auditory.mapper';
import { mapEventFormatToEventFormatDto } from './event-format.mapper';
import { mapEventTypeToEventTypeDto } from './event-type.mapper';

export function mapEventEditDataToEventEditDto(eventEditData: EventEditData): EventEditDto {
    return {
        title: eventEditData.title,
        description: eventEditData.description,
        digestText: eventEditData.digestText,
        pictureId: eventEditData.pictureId,
        isTimeFromNeeded: eventEditData.isTimeFromNeeded,
        dateTimeFrom: eventEditData.dateTimeFrom,
        isTimeToNeeded: eventEditData.isTimeToNeeded,
        dateTimeTo: eventEditData.dateTimeTo,
        link: eventEditData.link,
        addressName: eventEditData.addressName,
        latitude: eventEditData.latitude,
        longitude: eventEditData.longitude,
        isRegistrationRequired: eventEditData.isRegistrationRequired,
        registrationLastDate: eventEditData.registrationLastDate,
        isDigestNeeded: eventEditData.isDigestNeeded,
        notificationText: eventEditData.notificationText,
        type: mapEventTypeToEventTypeDto(eventEditData.type),
        format: mapEventFormatToEventFormatDto(eventEditData.format),
        auditory: mapEventAuditoryToEventAuditoryDto(eventEditData.auditory),
        id: eventEditData.id,
    };
}
