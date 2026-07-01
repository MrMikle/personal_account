import type { Profile } from '../model';

export type CurrentUser = Pick<Profile, 'id' | 'avatar' | 'userTypes'>;

export interface CurrentUserStore {
    getCurrentUser(): CurrentUser | null;
    setCurrentUser(currentUser: CurrentUser): void;
    getOrLoadCurrentUser(loader: () => Promise<CurrentUser>): Promise<CurrentUser>;
    clear(): void;
}
