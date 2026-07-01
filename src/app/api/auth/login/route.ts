import { NextRequest, NextResponse } from 'next/server';

import { API_ROUTES, request } from '@/data/api';
import { loginDtoSchema, loginResultDtoSchema } from '@/data/dto/auth';
import { mapLoginResultDtoToTokenPair } from '@/data/mappers/auth';

import {
    createRefreshTokenCookieOptions,
    getAuthCookieMaxAge,
    REFRESH_TOKEN_COOKIE_NAME,
} from '../_lib/auth-cookie';
import { handleAuthRouteError } from '../_lib/handle-auth-route-error';

export async function POST(nextRequest: NextRequest) {
    try {
        const body = await nextRequest.json();
        const loginDto = loginDtoSchema.parse(body);

        const backendResponse = await request<unknown>(API_ROUTES.auth.login, {
            method: 'POST',
            body: loginDto,
        });

        const loginResultDto = loginResultDtoSchema.parse(backendResponse);

        if (!loginResultDto.loginSucceeded) {
            return NextResponse.json(
                { message: 'Неверная электронная почта или пароль' },
                { status: 401 },
            );
        }

        const tokenPair = mapLoginResultDtoToTokenPair(loginResultDto);

        if (!tokenPair.refreshToken) {
            return NextResponse.json(
                { message: 'Refresh token was not returned from backend' },
                { status: 502 },
            );
        }

        const response = NextResponse.json({
            accessToken: tokenPair.accessToken,
        });

        response.cookies.set(
            REFRESH_TOKEN_COOKIE_NAME,
            tokenPair.refreshToken,
            createRefreshTokenCookieOptions(getAuthCookieMaxAge(loginDto.rememberMe)),
        );

        return response;
    } catch (error) {
        return handleAuthRouteError(error);
    }
}
