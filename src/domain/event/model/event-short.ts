import type { AppFile } from '@/domain/file';

import type { EventAuditory, EventFormat, EventStatus, EventType } from '../enums';

export interface EventShort {
    id: string;
    title: string | null;
    description: string | null;
    picture: AppFile | null;
    isTimeFromNeeded: boolean;
    dateTimeFrom: string | null;
    isTimeToNeeded: boolean;
    dateTimeTo: string | null;
    type: EventType;
    format: EventFormat;
    auditory: EventAuditory;
    status: EventStatus;
}
