import { z } from 'zod';

export const eventParticipantTypeDtoSchema = z.enum(['Inner', 'External']);
