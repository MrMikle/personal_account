import type { TokenPair } from '@/domain/auth';

import type { RefreshDto } from '@/data/dto/auth';

export function mapRefreshTokenToRefreshDto(refreshToken: string): RefreshDto {
    return {
        refreshToken: refreshToken,
    };
}

export function mapTokenPairToRefreshDto(tokenPair: TokenPair): RefreshDto {
    if (!tokenPair.refreshToken) {
        throw new Error('Refresh token is missing');
    }

    return {
        refreshToken: tokenPair.refreshToken,
    };
}
