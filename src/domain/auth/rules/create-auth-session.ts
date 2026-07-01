import type { AuthSession, TokenPair } from '../model';

export function createAuthSession(tokenPair: TokenPair, rememberMe: boolean): AuthSession {
    return {
        isAuthenticated: true,
        rememberMe: rememberMe,
        tokenPair: tokenPair,
    };
}
