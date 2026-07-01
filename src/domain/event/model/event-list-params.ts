import type { EventFormat, EventStatus, EventType } from '../enums';

export interface PublicEventListParams {
    name?: string;
    eventDate?: string;
    timezoneOffset: number;
    page: number;
    pageSize: number;
}

export interface AdminEventListParams extends PublicEventListParams {
    status?: EventStatus;
    eventType?: EventType;
    eventFormat?: EventFormat;
}
