import type { AuthSession, AuthSessionStore } from '@/domain/auth';

const ACCESS_TOKEN_COOKIE_NAME = 'accessToken';
const REMEMBER_ME_COOKIE_NAME = 'rememberMe';

const REMEMBER_ME_MAX_AGE_SECONDS = 60 * 60 * 24 * 40;

function isSecureCookieRequired(): boolean {
    return process.env.NODE_ENV === 'production';
}

function createCookieAttributes(maxAgeSeconds?: number): string[] {
    const attributes = ['Path=/', 'SameSite=Strict'];

    if (maxAgeSeconds !== undefined) {
        attributes.unshift(`Max-Age=${maxAgeSeconds}`);
    }

    if (isSecureCookieRequired()) {
        attributes.push('Secure');
    }

    return attributes;
}

function getCookie(name: string): string | null {
    if (typeof document === 'undefined') {
        return null;
    }

    const cookies = document.cookie.split(';').map((cookie) => cookie.trim());
    const cookie = cookies.find((item) => item.startsWith(`${name}=`));

    if (!cookie) {
        return null;
    }

    return decodeURIComponent(cookie.split('=').slice(1).join('='));
}

function setCookie(name: string, value: string, maxAgeSeconds?: number): void {
    if (typeof document === 'undefined') {
        return;
    }

    document.cookie = [
        `${name}=${encodeURIComponent(value)}`,
        ...createCookieAttributes(maxAgeSeconds),
    ].join('; ');
}

function deleteCookie(name: string): void {
    if (typeof document === 'undefined') {
        return;
    }

    document.cookie = [`${name}=`, ...createCookieAttributes(0)].join('; ');
}

function getSessionMaxAge(rememberMe: boolean): number | undefined {
    return rememberMe ? REMEMBER_ME_MAX_AGE_SECONDS : undefined;
}

export class CookieAuthSessionStore implements AuthSessionStore {
    public get(): AuthSession | null {
        const accessToken = getCookie(ACCESS_TOKEN_COOKIE_NAME);
        const rememberMe = getCookie(REMEMBER_ME_COOKIE_NAME) === 'true';

        if (!accessToken) {
            return null;
        }

        return {
            isAuthenticated: true,
            rememberMe: rememberMe,
            tokenPair: {
                accessToken: accessToken,
            },
        };
    }

    public save(session: AuthSession): void {
        const maxAge = getSessionMaxAge(session.rememberMe);

        setCookie(ACCESS_TOKEN_COOKIE_NAME, session.tokenPair.accessToken, maxAge);

        if (session.rememberMe) {
            setCookie(REMEMBER_ME_COOKIE_NAME, 'true', maxAge);
            return;
        }

        deleteCookie(REMEMBER_ME_COOKIE_NAME);
    }

    public clear(): void {
        deleteCookie(ACCESS_TOKEN_COOKIE_NAME);
        deleteCookie(REMEMBER_ME_COOKIE_NAME);
    }
}
