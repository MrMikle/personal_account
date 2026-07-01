export const PROFILE_AVATAR_UPDATED_EVENT = 'profile-avatar-updated';

export type ProfileAvatarUpdatedEventDetail = {
    avatarId: string;
};

export function notifyProfileAvatarUpdated(avatarId: string) {
    window.dispatchEvent(
        new CustomEvent<ProfileAvatarUpdatedEventDetail>(PROFILE_AVATAR_UPDATED_EVENT, {
            detail: {
                avatarId,
            },
        }),
    );
}

export function isProfileAvatarUpdatedEvent(
    event: Event,
): event is CustomEvent<ProfileAvatarUpdatedEventDetail> {
    return event instanceof CustomEvent && typeof event.detail?.avatarId === 'string';
}
