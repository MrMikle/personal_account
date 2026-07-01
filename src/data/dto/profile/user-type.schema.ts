import { z } from 'zod';

export const userTypeDtoSchema = z.enum(['Student', 'Employee']);
