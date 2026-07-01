import type { Country } from '@/domain/profile';

import type { CountryDto } from '@/data/dto/profile';

export function mapCountryDtoToCountry(dto: CountryDto): Country {
    return {
        id: dto.id,
        name: dto.name,
        code: dto.code,
    };
}
