import type { EventParticipant } from '@/domain/event';

import type { EventParticipantDto } from '@/data/dto/event';

import { mapUserShortDtoToUserShort } from '../user';

import { mapEventParticipantTypeDtoToEventParticipantType } from './event-participant-type.mapper';

export function mapEventParticipantDtoToEventParticipant(
    dto: EventParticipantDto,
): EventParticipant {
    return {
        id: dto.id,
        user: dto.user ? mapUserShortDtoToUserShort(dto.user) : null,
        email: dto.email,
        name: dto.name,
        phone: dto.phone,
        additionalInfo: dto.additionalInfo,
        participantType: mapEventParticipantTypeDtoToEventParticipantType(dto.participantType),
    };
}
