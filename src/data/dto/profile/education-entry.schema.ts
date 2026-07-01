import { z } from 'zod';

import { baseDictionaryDtoSchema } from '../common';

export const educationEntryDtoSchema = z.object({
    id: z.uuid(),
    faculty: baseDictionaryDtoSchema,
    group: baseDictionaryDtoSchema,
    educationStatus: baseDictionaryDtoSchema,
    educationBase: baseDictionaryDtoSchema,
    educationDirection: baseDictionaryDtoSchema,
    educationProfile: baseDictionaryDtoSchema,
    educationQualification: baseDictionaryDtoSchema,
    educationLevel: baseDictionaryDtoSchema,
    educationForm: baseDictionaryDtoSchema,
    educationYears: baseDictionaryDtoSchema,
    creditBooknumber: z.string().nullable(),
    course: z.number().int(),
    admissionYear: z.number().int(),
});
