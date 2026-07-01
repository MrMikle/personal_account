import { EventParticipantType } from '@/domain/event';

import type { EventParticipantTypeDto } from '@/data/dto/event';

const eventParticipantTypeDtoToDomainMap: Record<EventParticipantTypeDto, EventParticipantType> = {
    Inner: EventParticipantType.Inner,
    External: EventParticipantType.External,
};

export function mapEventParticipantTypeDtoToEventParticipantType(
    dto: EventParticipantTypeDto,
): EventParticipantType {
    return eventParticipantTypeDtoToDomainMap[dto];
}
