import type { EventAuditory, EventFormat, EventType } from '@/domain/event';

export type SaveAdminEventMode = 'create' | 'edit';

export type SaveAdminEventValues = {
    title: string;
    description: string;
    digestText: string | null;
    notificationText: string | null;
    pictureFile: File | null;
    pictureId: string | null;
    isTimeFromNeeded: boolean;
    dateTimeFrom: string;
    isTimeToNeeded: boolean;
    dateTimeTo: string;
    link: string | null;
    addressName: string | null;
    latitude: number | null;
    longitude: number | null;
    isRegistrationRequired: boolean;
    registrationLastDate: string | null;
    isDigestNeeded: boolean;
    type: EventType;
    format: EventFormat;
    auditory: EventAuditory;
};
