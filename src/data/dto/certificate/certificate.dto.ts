import type { z } from 'zod';

import { certificateDtoSchema } from './certificate.schema';

export type CertificateDto = z.infer<typeof certificateDtoSchema>;
