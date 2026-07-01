import type { z } from 'zod';

import { certificateReceiveTypeDtoSchema } from './certificate-receive-type.schema';

export type CertificateReceiveTypeDto = z.infer<typeof certificateReceiveTypeDtoSchema>;
