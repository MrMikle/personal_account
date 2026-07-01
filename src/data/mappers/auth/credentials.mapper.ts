import type { Credentials } from '@/domain/auth';

import type { LoginDto } from '@/data/dto/auth';

export function mapCredentialsToLoginDto(credentials: Credentials): LoginDto {
    return {
        email: credentials.email,
        password: credentials.password,
        rememberMe: credentials.rememberMe,
    };
}
