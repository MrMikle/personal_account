import { z } from 'zod';

export const certificateUserTypeDtoSchema = z.enum(['Student', 'Employee']);
