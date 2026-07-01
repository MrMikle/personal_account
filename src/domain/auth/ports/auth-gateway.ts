import type { Credentials, TokenPair } from '../model';

export interface AuthGateway {
    login(credentials: Credentials): Promise<TokenPair>;
    refresh(): Promise<TokenPair>;
    logout(): Promise<void>;
    revokeAll(): Promise<void>;
}
