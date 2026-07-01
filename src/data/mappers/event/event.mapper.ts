import type { Event } from '@/domain/event';

import type { EventDto } from '@/data/dto/event';

import { mapFileDtoToAppFile } from '../file';
import { mapUserShortDtoToUserShort } from '../user';

import { mapEventAuditoryDtoToEventAuditory } from './event-auditory.mapper';
import { mapEventFormatDtoToEventFormat } from './event-format.mapper';
import { mapEventParticipantDtoToEventParticipant } from './event-participant.mapper';
import { mapEventStatusDtoToEventStatus } from './event-status.mapper';
import { mapEventTypeDtoToEventType } from './event-type.mapper';

export function mapEventDtoToEvent(dto: EventDto): Event {
    return {
        id: dto.id,
        title: dto.title,
        description: dto.description,
        picture: dto.picture ? mapFileDtoToAppFile(dto.picture) : null,
        isTimeFromNeeded: dto.isTimeFromNeeded,
        dateTimeFrom: dto.dateTimeFrom,
        isTimeToNeeded: dto.isTimeToNeeded,
        dateTimeTo: dto.dateTimeTo,
        type: mapEventTypeDtoToEventType(dto.type),
        format: mapEventFormatDtoToEventFormat(dto.format),
        auditory: mapEventAuditoryDtoToEventAuditory(dto.auditory),
        status: mapEventStatusDtoToEventStatus(dto.status),
        link: dto.link,
        addressName: dto.addressName,
        latitude: dto.latitude,
        longitude: dto.longitude,
        isRegistrationRequired: dto.isRegistrationRequired,
        registrationLastDate: dto.registrationLastDate,
        isDigestNeeded: dto.isDigestNeeded ?? false,
        notificationText: dto.notificationText ?? null,
        digestText: dto.digestText ?? null,
        author: dto.author ? mapUserShortDtoToUserShort(dto.author) : null,
        participants: (dto.participants ?? []).map(mapEventParticipantDtoToEventParticipant),
    };
}
