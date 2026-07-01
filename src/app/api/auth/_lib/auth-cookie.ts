export const ACCESS_TOKEN_COOKIE_NAME = 'accessToken';
export const REFRESH_TOKEN_COOKIE_NAME = 'refreshToken';
export const REMEMBER_ME_COOKIE_NAME = 'rememberMe';

const REMEMBER_ME_MAX_AGE_SECONDS = 60 * 60 * 24 * 40;

export function getAuthCookieMaxAge(rememberMe: boolean): number | undefined {
    return rememberMe ? REMEMBER_ME_MAX_AGE_SECONDS : undefined;
}

export function createRefreshTokenCookieOptions(maxAgeSeconds?: number) {
    const options = {
        httpOnly: true,
        path: '/',
        sameSite: 'strict' as const,
        secure: process.env.NODE_ENV === 'production',
    };

    if (maxAgeSeconds === undefined) {
        return options;
    }

    return {
        ...options,
        maxAge: maxAgeSeconds,
    };
}

export function createDeletedRefreshTokenCookieOptions() {
    return {
        httpOnly: true,
        maxAge: 0,
        path: '/',
        sameSite: 'strict' as const,
        secure: process.env.NODE_ENV === 'production',
    };
}

export function createDeletedAccessTokenCookieOptions() {
    return {
        maxAge: 0,
        path: '/',
        sameSite: 'strict' as const,
        secure: process.env.NODE_ENV === 'production',
    };
}
