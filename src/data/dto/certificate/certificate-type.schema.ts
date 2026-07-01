import { z } from 'zod';

export const certificateTypeDtoSchema = z.enum(['ForPlaceWhereNeeded', 'PensionForKazakhstan']);
