import { EventStatus } from '@/domain/event';

import type { EventStatusDto } from '@/data/dto/event';

const eventStatusDtoToDomainMap: Record<EventStatusDto, EventStatus> = {
    Draft: EventStatus.Draft,
    Actual: EventStatus.Actual,
    Finished: EventStatus.Finished,
    Archive: EventStatus.Archive,
};

const eventStatusToDtoMap: Record<EventStatus, EventStatusDto> = {
    [EventStatus.Draft]: 'Draft',
    [EventStatus.Actual]: 'Actual',
    [EventStatus.Finished]: 'Finished',
    [EventStatus.Archive]: 'Archive',
};

export function mapEventStatusDtoToEventStatus(dto: EventStatusDto): EventStatus {
    return eventStatusDtoToDomainMap[dto];
}

export function mapEventStatusToEventStatusDto(status: EventStatus): EventStatusDto {
    return eventStatusToDtoMap[status];
}
