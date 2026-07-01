import { z } from 'zod';

export const certificateReceiveTypeDtoSchema = z.enum(['Electronic', 'Paper']);
