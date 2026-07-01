import { z } from 'zod';

export const eventFormatDtoSchema = z.enum(['Online', 'Offline']);
