import { z } from 'zod';

import { certificateReceiveTypeDtoSchema } from './certificate-receive-type.schema';
import { certificateStaffTypeDtoSchema } from './certificate-staff-type.schema';
import { certificateTypeDtoSchema } from './certificate-type.schema';
import { certificateUserTypeDtoSchema } from './certificate-user-type.schema';

export const certificateCreateDtoSchema = z.object({
    type: certificateTypeDtoSchema.nullable(),
    staffType: certificateStaffTypeDtoSchema.nullable(),
    userType: certificateUserTypeDtoSchema,
    educationEntryId: z.uuid().nullable(),
    employeePostId: z.uuid().nullable(),
    receiveType: certificateReceiveTypeDtoSchema,
});
