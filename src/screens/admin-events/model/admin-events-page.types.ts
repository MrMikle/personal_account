import type { EventShort } from '@/domain/event';

export type AdminEventListItem = EventShort & {
    pictureSrc: string | null;
};

export type AdminEventsFilterValues = {
    eventDate: string;
    eventFormat: string;
    eventType: string;
    name: string;
    status: string;
};
