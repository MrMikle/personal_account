import type { TokenPair } from '@/domain/auth';

import type { LoginResultDto, TokenPairDto } from '@/data/dto/auth';

type TokenPairDtoLike = Pick<LoginResultDto | TokenPairDto, 'accessToken' | 'refreshToken'>;

export function mapTokenPairDtoToTokenPair(dto: TokenPairDtoLike): TokenPair {
    if (!dto.accessToken || !dto.refreshToken) {
        throw new Error('Auth token pair is incompete');
    }

    return {
        accessToken: dto.accessToken,
        refreshToken: dto.refreshToken,
    };
}
