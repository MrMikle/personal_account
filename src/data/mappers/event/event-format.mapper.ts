import { EventFormat } from '@/domain/event';

import type { EventFormatDto } from '@/data/dto/event';

const eventFormatDtoToDomainMap: Record<EventFormatDto, EventFormat> = {
    Online: EventFormat.Online,
    Offline: EventFormat.Offline,
};

const eventFormatToDtoMap: Record<EventFormat, EventFormatDto> = {
    [EventFormat.Online]: 'Online',
    [EventFormat.Offline]: 'Offline',
};

export function mapEventFormatDtoToEventFormat(dto: EventFormatDto): EventFormat {
    return eventFormatDtoToDomainMap[dto];
}

export function mapEventFormatToEventFormatDto(format: EventFormat): EventFormatDto {
    return eventFormatToDtoMap[format];
}
