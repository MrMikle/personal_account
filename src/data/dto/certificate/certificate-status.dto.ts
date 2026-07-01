import type { z } from 'zod';

import { certificateStatusDtoSchema } from './certificate-status.schema';

export type CertificateStatusDto = z.infer<typeof certificateStatusDtoSchema>;
