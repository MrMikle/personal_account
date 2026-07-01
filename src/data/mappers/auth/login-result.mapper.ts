import type { TokenPair } from '@/domain/auth';

import type { LoginResultDto } from '@/data/dto/auth';

import { mapTokenPairDtoToTokenPair } from './token-pair.mapper';

export function mapLoginResultDtoToTokenPair(dto: LoginResultDto): TokenPair {
    if (!dto.loginSucceeded) {
        throw new Error('Login failed');
    }

    return mapTokenPairDtoToTokenPair(dto);
}
