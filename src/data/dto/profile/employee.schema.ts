import { z } from 'zod';

import { employeePostDtoSchema } from './employee-post.schema';
import { experienceDtoSchema } from './experience.schema';

export const employeeDtoSchema = z.object({
    id: z.uuid(),
    experience: z.array(experienceDtoSchema).nullable(),
    posts: z.array(employeePostDtoSchema).nullable(),
});
