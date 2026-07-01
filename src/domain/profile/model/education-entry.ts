import type { BaseDictionary } from '@/domain/common';

export interface EducationEntry {
    id: string;
    faculty: BaseDictionary;
    group: BaseDictionary;
    educationStatus: BaseDictionary;
    educationBase: BaseDictionary;
    educationDirection: BaseDictionary;
    educationProfile: BaseDictionary;
    educationQualification: BaseDictionary;
    educationLevel: BaseDictionary;
    educationForm: BaseDictionary;
    educationYears: BaseDictionary;
    creditBookNumber: string | null;
    course: number;
    admissionYear: number;
}
