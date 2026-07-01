import type { UsefulService } from '@/domain/useful-service';

import type { UsefulServiceDto } from '@/data/dto/useful-service';

import { mapFileDtoToAppFile } from '../file';

import { mapUsefulServiceCategoryDtoToUsefulServiceCategory } from './useful-service-category.mapper';

export function mapUsefulServiceDtoToUsefulService(dto: UsefulServiceDto): UsefulService {
    return {
        id: dto.id,
        category: mapUsefulServiceCategoryDtoToUsefulServiceCategory(dto.category),
        title: dto.title,
        description: dto.description,
        link: dto.link,
        termsOfDistribution: dto.termsOfDisctribution,
        logo: dto.logo ? mapFileDtoToAppFile(dto.logo) : null,
    };
}
