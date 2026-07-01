import type { UserShort } from '@/domain/user';

import { EventParticipant } from './event-participant';
import { EventShort } from './event-short';

export interface Event extends EventShort {
    link: string | null;
    addressName: string | null;
    latitude: number | null;
    longitude: number | null;
    isRegistrationRequired: boolean;
    registrationLastDate: string | null;
    isDigestNeeded: boolean;
    notificationText: string | null;
    digestText: string | null;
    author: UserShort | null;
    participants: EventParticipant[];
}
