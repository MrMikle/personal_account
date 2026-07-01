import { EventAuditory } from '@/domain/event';

import type { EventAuditoryDto } from '@/data/dto/event';

const eventAuditoryDtoToDomainMap: Record<EventAuditoryDto, EventAuditory> = {
    All: EventAuditory.All,
    Students: EventAuditory.Students,
    Employees: EventAuditory.Employees,
};

const eventAuditoryToDtoMap: Record<EventAuditory, EventAuditoryDto> = {
    [EventAuditory.All]: 'All',
    [EventAuditory.Students]: 'Students',
    [EventAuditory.Employees]: 'Employees',
};

export function mapEventAuditoryDtoToEventAuditory(dto: EventAuditoryDto): EventAuditory {
    return eventAuditoryDtoToDomainMap[dto];
}

export function mapEventAuditoryToEventAuditoryDto(auditory: EventAuditory): EventAuditoryDto {
    return eventAuditoryToDtoMap[auditory];
}
