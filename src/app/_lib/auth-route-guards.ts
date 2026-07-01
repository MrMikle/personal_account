import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import {
    ACCESS_TOKEN_COOKIE_NAME,
    REFRESH_TOKEN_COOKIE_NAME,
} from '@/app/api/auth/_lib/auth-cookie';

import { hasAdminRole } from '@/domain/auth';

const LOGIN_PATH = '/login';
const PROFILE_PATH = '/profile';
const FORBIDDEN_PATH = '/403';

async function getAuthTokens() {
    const cookieStore = await cookies();

    return {
        accessToken: cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value ?? null,
        refreshToken: cookieStore.get(REFRESH_TOKEN_COOKIE_NAME)?.value ?? null,
    };
}

export async function hasAuthSession() {
    const { accessToken, refreshToken } = await getAuthTokens();

    return Boolean(accessToken || refreshToken);
}

export async function requireAuth() {
    if (!(await hasAuthSession())) {
        redirect(LOGIN_PATH);
    }
}

export async function requireAdmin() {
    const { accessToken } = await getAuthTokens();

    if (!hasAdminRole(accessToken)) {
        redirect(FORBIDDEN_PATH);
    }
}

export async function redirectAuthorizedUser() {
    if (await hasAuthSession()) {
        redirect(PROFILE_PATH);
    }
}
