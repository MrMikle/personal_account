import type { EventStatus } from '../enums';

export interface EventStatusChangeData {
    id: string;
    newStatus: EventStatus;
}
