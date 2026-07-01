import type { EventShort } from '@/domain/event';

import type { EventShortDto } from '@/data/dto/event';

import { mapFileDtoToAppFile } from '../file';

import { mapEventAuditoryDtoToEventAuditory } from './event-auditory.mapper';
import { mapEventFormatDtoToEventFormat } from './event-format.mapper';
import { mapEventStatusDtoToEventStatus } from './event-status.mapper';
import { mapEventTypeDtoToEventType } from './event-type.mapper';

export function mapEventShortDtoToEventShort(dto: EventShortDto): EventShort {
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
    };
}
