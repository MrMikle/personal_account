import { Gender } from '@/domain/profile';

import type { GenderDto } from '@/data/dto/profile';

const genderDtoToDomainMap: Record<GenderDto, Gender> = {
    NotDefined: Gender.NotDefined,
    Male: Gender.Male,
    Female: Gender.Female,
};

const genderToDtoMap: Record<Gender, GenderDto> = {
    [Gender.NotDefined]: 'NotDefined',
    [Gender.Male]: 'Male',
    [Gender.Female]: 'Female',
};

export function mapGenderDtoToGender(dto: GenderDto): Gender {
    return genderDtoToDomainMap[dto];
}

export function mapGenderToGenderDto(gender: Gender): GenderDto {
    return genderToDtoMap[gender];
}
