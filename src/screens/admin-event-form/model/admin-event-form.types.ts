import type { EventAuditory, EventFormat, EventType } from '@/domain/event';

export type AdminEventFormMode = 'create' | 'edit';

export type AdminEventFormValues = {
    title: string;
    description: string;
    digestText: string;
    notificationText: string;
    pictureFile: File | null;
    pictureId: string | null;
    isPictureRemoved: boolean;
    isTimeFromNeeded: boolean;
    dateTimeFrom: string;
    isTimeToNeeded: boolean;
    dateTimeTo: string;
    link: string;
    addressName: string;
    latitude: string;
    longitude: string;
    isRegistrationRequired: boolean;
    registrationLastDate: string;
    isDigestNeeded: boolean;
    type: EventType;
    format: EventFormat;
    auditory: EventAuditory;
};

export type AddressSuggestion = {
    addressName: string;
    latitude: string;
    longitude: string;
};
