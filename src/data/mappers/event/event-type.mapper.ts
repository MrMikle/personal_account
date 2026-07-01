import { EventType } from '@/domain/event';

import type { EventTypeDto } from '@/data/dto/event';

const eventTypeDtoToDomainMap: Record<EventTypeDto, EventType> = {
    Open: EventType.Open,
    Close: EventType.Close,
};

const eventTypeToDtoMap: Record<EventType, EventTypeDto> = {
    [EventType.Open]: 'Open',
    [EventType.Close]: 'Close',
};

export function mapEventTypeDtoToEventType(dto: EventTypeDto): EventType {
    return eventTypeDtoToDomainMap[dto];
}

export function mapEventTypeToEventTypeDto(type: EventType): EventTypeDto {
    return eventTypeToDtoMap[type];
}
