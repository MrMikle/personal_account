import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { API_ROUTES, request } from '@/data/api';

import {
    ACCESS_TOKEN_COOKIE_NAME,
    createDeletedAccessTokenCookieOptions,
    createDeletedRefreshTokenCookieOptions,
    REFRESH_TOKEN_COOKIE_NAME,
} from '../_lib/auth-cookie';

export async function POST() {
    const response = NextResponse.json({ success: true });

    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value;

        if (accessToken) {
            await request<void>(API_ROUTES.auth.logout, {
                authToken: accessToken,
                method: 'POST',
            });
        }
    } catch {}

    response.cookies.set(ACCESS_TOKEN_COOKIE_NAME, '', createDeletedAccessTokenCookieOptions());

    response.cookies.set(REFRESH_TOKEN_COOKIE_NAME, '', createDeletedRefreshTokenCookieOptions());

    return response;
}
