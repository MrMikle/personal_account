import type { EventCreateData } from '@/domain/event';

import type { EventCreateDto } from '@/data/dto/event';

import { mapEventAuditoryToEventAuditoryDto } from './event-auditory.mapper';
import { mapEventFormatToEventFormatDto } from './event-format.mapper';
import { mapEventTypeToEventTypeDto } from './event-type.mapper';

export function mapEventCreateDataToEventCreateDto(
    eventCreateData: EventCreateData,
): EventCreateDto {
    return {
        title: eventCreateData.title,
        description: eventCreateData.description,
        digestText: eventCreateData.digestText,
        pictureId: eventCreateData.pictureId,
        isTimeFromNeeded: eventCreateData.isTimeFromNeeded,
        dateTimeFrom: eventCreateData.dateTimeFrom,
        isTimeToNeeded: eventCreateData.isTimeToNeeded,
        dateTimeTo: eventCreateData.dateTimeTo,
        link: eventCreateData.link,
        addressName: eventCreateData.addressName,
        latitude: eventCreateData.latitude,
        longitude: eventCreateData.longitude,
        isRegistrationRequired: eventCreateData.isRegistrationRequired,
        registrationLastDate: eventCreateData.registrationLastDate,
        isDigestNeeded: eventCreateData.isDigestNeeded,
        notificationText: eventCreateData.notificationText,
        type: mapEventTypeToEventTypeDto(eventCreateData.type),
        format: mapEventFormatToEventFormatDto(eventCreateData.format),
        auditory: mapEventAuditoryToEventAuditoryDto(eventCreateData.auditory),
    };
}
