import type { AuthSession } from '../model';

export interface AuthSessionStore {
    get(): AuthSession | null;
    save(session: AuthSession): void;
    clear(): void;
}
