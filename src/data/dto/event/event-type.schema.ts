import { z } from 'zod';

export const eventTypeDtoSchema = z.enum(['Open', 'Close']);
