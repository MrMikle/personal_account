import type { z } from 'zod';

import { certificateUserTypeDtoSchema } from './certificate-user-type.schema';

export type CertificateUserTypeDto = z.infer<typeof certificateUserTypeDtoSchema>;
