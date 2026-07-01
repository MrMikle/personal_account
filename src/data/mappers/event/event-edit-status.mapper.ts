import type { EventStatusChangeData } from '@/domain/event';

import type { EventEditStatusDto } from '@/data/dto/event';

import { mapEventStatusToEventStatusDto } from './event-status.mapper';

export function mapEventStatusChangeDataToEventEditStatusDto(
    eventStatusChangeData: EventStatusChangeData,
): EventEditStatusDto {
    return {
        id: eventStatusChangeData.id,
        newStatus: mapEventStatusToEventStatusDto(eventStatusChangeData.newStatus),
    };
}
