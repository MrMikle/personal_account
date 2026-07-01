import type { z } from 'zod';

import { countryDtoSchema } from './country.schema';

export type CountryDto = z.infer<typeof countryDtoSchema>;
