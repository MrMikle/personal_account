import type { AuthSession } from '../model';

export function isAuthenticated(session: AuthSession | null): boolean {
    return Boolean(session?.isAuthenticated && session?.tokenPair.accessToken);
}
