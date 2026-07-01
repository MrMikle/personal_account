import type { z } from 'zod';

import { certificateStaffTypeDtoSchema } from './certificate-staff-type.schema';

export type CertificateStaffTypeDto = z.infer<typeof certificateStaffTypeDtoSchema>;
