import type { Experience } from '@/domain/profile';

import type { ExperienceDto } from '@/data/dto/profile';

export function mapExperienceDtoToExperience(dto: ExperienceDto): Experience {
    return {
        id: dto.id,
        years: dto.years,
        months: dto.months,
        type: dto.type,
    };
}
