import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { API_ROUTES, request } from '@/data/api';

import {
    ACCESS_TOKEN_COOKIE_NAME,
    createDeletedAccessTokenCookieOptions,
    createDeletedRefreshTokenCookieOptions,
    REFRESH_TOKEN_COOKIE_NAME,
} from '../_lib/auth-cookie';
import { handleAuthRouteError } from '../_lib/handle-auth-route-error';

export async function POST() {
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value;

        if (!accessToken) {
            return NextResponse.json({ message: 'Access token is missing' }, { status: 401 });
        }

        await request<void>(API_ROUTES.auth.revokeAll, {
            method: 'POST',
            authToken: accessToken,
        });

        const response = NextResponse.json({ success: true });

        response.cookies.set(ACCESS_TOKEN_COOKIE_NAME, '', createDeletedAccessTokenCookieOptions());

        response.cookies.set(
            REFRESH_TOKEN_COOKIE_NAME,
            '',
            createDeletedRefreshTokenCookieOptions(),
        );

        return response;
    } catch (error) {
        return handleAuthRouteError(error);
    }
}
