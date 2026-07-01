import { z } from 'zod';

export const employmentTypeDtoSchema = z.enum([
    'MainPlace',
    'PartTime',
    'InnerPartTime',
    'Freelance',
]);
