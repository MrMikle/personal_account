import type { UserShort } from '@/domain/user';

import type { UserShortDto } from '@/data/dto/user';

import { mapFileDtoToAppFile } from '../file';
import { mapGenderDtoToGender } from '../profile';

export function mapUserShortDtoToUserShort(dto: UserShortDto): UserShort {
    return {
        id: dto.id,
        lastName: dto.lastName,
        firstName: dto.firstName,
        patronymic: dto.patronymic,
        birthDate: dto.birthDate,
        gender: mapGenderDtoToGender(dto.gender),
        email: dto.email,
        avatar: dto.avatar ? mapFileDtoToAppFile(dto.avatar) : null,
    };
}
