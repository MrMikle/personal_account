import { EducationEntry } from '@/domain/profile';

import type { EducationEntryDto } from '@/data/dto/profile';

import { mapBaseDictionaryDtoToBaseDictionary } from '../common';

export function mapEducationEntryDtoToEducationEntry(dto: EducationEntryDto): EducationEntry {
    return {
        id: dto.id,
        faculty: mapBaseDictionaryDtoToBaseDictionary(dto.faculty),
        group: mapBaseDictionaryDtoToBaseDictionary(dto.group),
        educationStatus: mapBaseDictionaryDtoToBaseDictionary(dto.educationStatus),
        educationBase: mapBaseDictionaryDtoToBaseDictionary(dto.educationBase),
        educationDirection: mapBaseDictionaryDtoToBaseDictionary(dto.educationDirection),
        educationProfile: mapBaseDictionaryDtoToBaseDictionary(dto.educationProfile),
        educationQualification: mapBaseDictionaryDtoToBaseDictionary(dto.educationQualification),
        educationLevel: mapBaseDictionaryDtoToBaseDictionary(dto.educationLevel),
        educationForm: mapBaseDictionaryDtoToBaseDictionary(dto.educationForm),
        educationYears: mapBaseDictionaryDtoToBaseDictionary(dto.educationYears),
        creditBookNumber: dto.creditBooknumber,
        course: dto.course,
        admissionYear: dto.admissionYear,
    };
}
