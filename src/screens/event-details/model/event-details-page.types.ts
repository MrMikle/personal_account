import type { Event } from '@/domain/event';

export type EventDetails = Event & {
    pictureSrc: string | null;
};
