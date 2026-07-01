import { z } from 'zod';

export const certificateStaffTypeDtoSchema = z.enum([
    'ForPlaceOfWork',
    'ForExperience',
    'ForVisa',
    'ForWorkBookCopy',
]);
