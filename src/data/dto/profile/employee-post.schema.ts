import { z } from 'zod';

import { baseDictionaryDtoSchema } from '../common';

import { departmentDtoSchema } from './department.schema';
import { employmentTypeDtoSchema } from './employment-type.schema';

export const employeePostDtoSchema = z.object({
    id: z.uuid(),
    rate: z.number(),
    departments: z.array(departmentDtoSchema).nullable(),
    postType: baseDictionaryDtoSchema,
    postName: baseDictionaryDtoSchema,
    dateStart: z.iso.date().nullable(),
    dateEnd: z.iso.date().nullable(),
    employmentType: employmentTypeDtoSchema,
});
