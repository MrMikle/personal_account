import { z } from 'zod';

import { certificateDtoSchema } from './certificate.schema';

export const certificateListDtoSchema = z.array(certificateDtoSchema);
