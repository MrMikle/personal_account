import type { Event } from '@/domain/event';

export type AdminEventDetailsState = Event & {
    participantAvatarSrcById: Record<string, string | null>;
    pictureSrc: string | null;
};
