import { z } from 'zod';

export const genderDtoSchema = z.enum(['NotDefined', 'Male', 'Female']);
