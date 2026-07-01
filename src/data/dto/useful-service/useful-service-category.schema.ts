import { z } from 'zod';

export const usefulServiceCategoryDtoSchema = z.enum(['ForAll', 'Students', 'Employees']);
