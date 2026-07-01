import type { Profile } from '@/domain/profile';

import type { ProfileDto } from '@/data/dto/profile';

import { mapFileDtoToAppFile } from '../file';

import { mapContactDtoToContact } from './contact.mapper';
import { mapCountryDtoToCountry } from './country.mapper';
import { mapGenderDtoToGender } from './gender.mapper';
import { mapUserTypeDtoToUserType } from './user-type.mapper';

export function mapProfileDtoToProfile(dto: ProfileDto): Profile {
    return {
        id: dto.id,
        email: dto.email,
        lastName: dto.lastName,
        firstName: dto.firstName,
        patronymic: dto.patronymic,
        birthDate: dto.birthDate,
        gender: mapGenderDtoToGender(dto.gender),
        avatar: dto.avatar ? mapFileDtoToAppFile(dto.avatar) : null,
        citizenship: dto.citizenship ? mapCountryDtoToCountry(dto.citizenship) : null,
        address: dto.address,
        contacts: (dto.contacts ?? []).map(mapContactDtoToContact),
        userTypes: (dto.userTypes ?? []).map(mapUserTypeDtoToUserType),
    };
}
