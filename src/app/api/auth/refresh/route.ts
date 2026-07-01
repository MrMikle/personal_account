import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { API_ROUTES, request } from '@/data/api';
import { tokenPairDtoSchema } from '@/data/dto/auth';
import { mapRefreshTokenToRefreshDto, mapTokenPairDtoToTokenPair } from '@/data/mappers/auth';

import {
    createRefreshTokenCookieOptions,
    getAuthCookieMaxAge,
    REFRESH_TOKEN_COOKIE_NAME,
    REMEMBER_ME_COOKIE_NAME,
} from '../_lib/auth-cookie';
import { handleAuthRouteError } from '../_lib/handle-auth-route-error';

export async function POST() {
    try {
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE_NAME)?.value;

        if (!refreshToken) {
            return NextResponse.json({ message: 'Refresh token is missing' }, { status: 401 });
        }

        const backendResponse = await request<unknown>(API_ROUTES.auth.refresh, {
            method: 'POST',
            body: mapRefreshTokenToRefreshDto(refreshToken),
        });

        const tokenPairDto = tokenPairDtoSchema.parse(backendResponse);
        const tokenPair = mapTokenPairDtoToTokenPair(tokenPairDto);

        if (!tokenPair.refreshToken) {
            return NextResponse.json(
                { message: 'Refresh token was not returned from backend' },
                { status: 502 },
            );
        }

        const rememberMe = cookieStore.get(REMEMBER_ME_COOKIE_NAME)?.value === 'true';

        const response = NextResponse.json({
            accessToken: tokenPair.accessToken,
        });

        response.cookies.set(
            REFRESH_TOKEN_COOKIE_NAME,
            tokenPair.refreshToken,
            createRefreshTokenCookieOptions(getAuthCookieMaxAge(rememberMe)),
        );

        return response;
    } catch (error) {
        return handleAuthRouteError(error);
    }
}
