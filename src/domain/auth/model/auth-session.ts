import type { TokenPair } from './token-pair';

export interface AuthSession {
    isAuthenticated: boolean;
    rememberMe: boolean;
    tokenPair: TokenPair;
}
