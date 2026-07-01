import type { AuthGateway, AuthSessionStore, TokenPair } from '@/domain/auth';
import { createAuthSession } from '@/domain/auth';

import { request, requestBlob } from './http-client';
import { HttpError } from './http-error';
import type { HttpRequestOptions } from './request-options';

function isUnauthorizedError(error: unknown): error is HttpError {
    return error instanceof HttpError && error.status === 401;
}

export class AuthenticatedHttpClient {
    private refreshPromise: Promise<TokenPair> | null = null;

    public constructor(
        private readonly authSessionStore: AuthSessionStore,
        private readonly authGateway: AuthGateway,
    ) {}

    public async request<TResponse>(
        path: string,
        options: HttpRequestOptions = {},
    ): Promise<TResponse> {
        try {
            return await request<TResponse>(path, {
                ...options,
                authToken: options.authToken ?? this.getAccessToken(),
            });
        } catch (error) {
            if (!isUnauthorizedError(error)) {
                throw error;
            }

            const tokenPair = await this.refreshSession();

            return request<TResponse>(path, {
                ...options,
                authToken: tokenPair.accessToken,
            });
        }
    }

    public async requestBlob(path: string, options: HttpRequestOptions = {}): Promise<Blob> {
        try {
            return await requestBlob(path, {
                ...options,
                authToken: options.authToken ?? this.getAccessToken(),
            });
        } catch (error) {
            if (!isUnauthorizedError(error)) {
                throw error;
            }

            const tokenPair = await this.refreshSession();

            return requestBlob(path, {
                ...options,
                authToken: tokenPair.accessToken,
            });
        }
    }

    private getAccessToken(): string | undefined {
        return this.authSessionStore.get()?.tokenPair.accessToken;
    }

    private async refreshSession(): Promise<TokenPair> {
        const currentSession = this.authSessionStore.get();

        try {
            const tokenPair = await this.getRefreshPromise();

            this.authSessionStore.save(
                createAuthSession(tokenPair, currentSession?.rememberMe ?? false),
            );

            return tokenPair;
        } catch (error) {
            try {
                await this.authGateway.logout();
            } catch {}

            this.authSessionStore.clear();

            throw error;
        }
    }

    private getRefreshPromise(): Promise<TokenPair> {
        if (!this.refreshPromise) {
            this.refreshPromise = this.authGateway.refresh().finally(() => {
                this.refreshPromise = null;
            });
        }

        return this.refreshPromise;
    }
}
