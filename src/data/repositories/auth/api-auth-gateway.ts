import { z } from 'zod';

import type { AuthGateway, Credentials, TokenPair } from '@/domain/auth';

const CLIENT_AUTH_ROUTES = {
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    revokeAll: '/api/auth/revoke-all',
} as const;

const accessTokenResponseSchema = z.object({
    accessToken: z.string().min(1),
});

type RequestClientAuthOptions = {
    body?: unknown;
    method: 'POST';
};

async function requestClientAuth<TResponse>(
    path: string,
    options: RequestClientAuthOptions,
): Promise<TResponse> {
    const response = await fetch(path, {
        method: options.method,
        credentials: 'same-origin',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const responseBody = await response.json().catch(() => null);

    if (!response.ok) {
        const message =
            typeof responseBody === 'object' &&
            responseBody !== null &&
            'message' in responseBody &&
            typeof responseBody.message === 'string'
                ? responseBody.message
                : 'Auth request failed';

        throw new Error(message);
    }

    return responseBody as TResponse;
}

export class ApiAuthGateway implements AuthGateway {
    public async login(credentials: Credentials): Promise<TokenPair> {
        const response = await requestClientAuth<unknown>(CLIENT_AUTH_ROUTES.login, {
            method: 'POST',
            body: credentials,
        });

        return accessTokenResponseSchema.parse(response);
    }

    public async refresh(): Promise<TokenPair> {
        const response = await requestClientAuth<unknown>(CLIENT_AUTH_ROUTES.refresh, {
            method: 'POST',
        });

        return accessTokenResponseSchema.parse(response);
    }

    public async logout(): Promise<void> {
        await requestClientAuth<unknown>(CLIENT_AUTH_ROUTES.logout, {
            method: 'POST',
        });
    }

    public async revokeAll(): Promise<void> {
        await requestClientAuth<unknown>(CLIENT_AUTH_ROUTES.revokeAll, {
            method: 'POST',
        });
    }
}
