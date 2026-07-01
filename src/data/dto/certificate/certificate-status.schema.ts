import { z } from 'zod';

export const certificateStatusDtoSchema = z.enum(['Created', 'InProcess', 'Finished']);
