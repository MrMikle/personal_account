import type { z } from 'zod';

import { certificateTypeDtoSchema } from './certificate-type.schema';

export type CertificateTypeDto = z.infer<typeof certificateTypeDtoSchema>;
