import type { ProfileShort } from '@/domain/user';

import type { ProfileShortDto } from '@/data/dto/user/profile-short.dto';

export function mapProfileShortDtoToProfileShort(dto: ProfileShortDto): ProfileShort {
    return {
        id: dto.id,
        email: dto.email,
        lastName: dto.lastName,
        firstName: dto.firstName,
        patronymic: dto.patronymic,
        birthDate: dto.birthDate,
    };
}
