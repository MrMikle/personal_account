import type { z } from 'zod';

import { certificateCreateDtoSchema } from './certificate-create.schema';

export type CertificateCreateDto = z.infer<typeof certificateCreateDtoSchema>;
