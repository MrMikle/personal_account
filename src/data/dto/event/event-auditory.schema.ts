import { z } from 'zod';

export const eventAuditoryDtoSchema = z.enum(['All', 'Students', 'Employees']);
