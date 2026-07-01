import { z } from 'zod';

export const contactTypeDtoSchema = z.enum(['Phone', 'Email', 'SocialMedia']);
