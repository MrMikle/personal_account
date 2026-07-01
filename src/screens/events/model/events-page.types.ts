import type { EventShort } from '@/domain/event';

export type EventListItem = EventShort & {
    pictureSrc: string | null;
};
