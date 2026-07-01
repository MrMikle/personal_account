import type { ProfileUpdateData } from '@/domain/profile';

import type { ProfileUpdateDto } from '@/data/dto/profile';

import { mapGenderToGenderDto } from './gender.mapper';

export function mapProfileUpdateDataToProfileUpdateDto(
    profileUpdateData: ProfileUpdateData,
): ProfileUpdateDto {
    return {
        lastName: profileUpdateData.lastName,
        firstName: profileUpdateData.lastName,
        patronymic: profileUpdateData.lastName,
        birthDate: profileUpdateData.birthDate,
        gender: mapGenderToGenderDto(profileUpdateData.gender),
    };
}
