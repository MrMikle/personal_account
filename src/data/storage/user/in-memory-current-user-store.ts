import type { CurrentUser, CurrentUserStore } from '@/domain/profile';

export class InMemoryCurrentUserStore implements CurrentUserStore {
    private currentUser: CurrentUser | null = null;

    private loadingPromise: Promise<CurrentUser> | null = null;

    public getCurrentUser(): CurrentUser | null {
        if (!this.currentUser) {
            return null;
        }

        return {
            ...this.currentUser,
            userTypes: [...this.currentUser.userTypes],
        };
    }

    public setCurrentUser(currentUser: CurrentUser): void {
        this.currentUser = {
            ...currentUser,
            userTypes: [...currentUser.userTypes],
        };
    }

    public async getOrLoadCurrentUser(loader: () => Promise<CurrentUser>): Promise<CurrentUser> {
        const cachedCurrentUser = this.getCurrentUser();

        if (cachedCurrentUser) {
            return cachedCurrentUser;
        }

        if (!this.loadingPromise) {
            this.loadingPromise = loader()
                .then((currentUser) => {
                    this.setCurrentUser(currentUser);

                    return currentUser;
                })
                .finally(() => {
                    this.loadingPromise = null;
                });
        }

        return this.loadingPromise;
    }

    public clear(): void {
        this.currentUser = null;
        this.loadingPromise = null;
    }
}
