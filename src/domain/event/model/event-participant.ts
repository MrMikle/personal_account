import type { UserShort } from '@/domain/user';

import type { EventParticipantType } from '../enums';

export interface EventParticipant {
    id: string;
    user: UserShort | null;
    email: string | null;
    name: string | null;
    phone: string | null;
    additionalInfo: string | null;
    participantType: EventParticipantType;
}
