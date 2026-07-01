import { z } from 'zod';

export const eventStatusDtoSchema = z.enum(['Draft', 'Actual', 'Finished', 'Archive']);
