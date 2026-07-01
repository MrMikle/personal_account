import { EventAuditory, EventFormat, EventType } from '../enums';

export interface EventCreateData {
    title: string | null;
    description: string | null;
    digestText: string | null;
    pictureId: string | null;
    isTimeFromNeeded: boolean;
    dateTimeFrom: string;
    isTimeToNeeded: boolean;
    dateTimeTo: string | null;
    link: string | null;
    addressName: string | null;
    latitude: number | null;
    longitude: number | null;
    isRegistrationRequired: boolean;
    registrationLastDate: string | null;
    isDigestNeeded: boolean;
    notificationText: string | null;
    type: EventType;
    format: EventFormat;
    auditory: EventAuditory;
}
