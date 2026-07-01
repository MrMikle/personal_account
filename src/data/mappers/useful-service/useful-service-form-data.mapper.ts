import type { UsefulServiceFormData } from '@/domain/useful-service';

import type { UsefulServiceEditCreateDto } from '@/data/dto/useful-service';

import { mapUsefulServiceCategoryToUsefulServiceCategoryDto } from './useful-service-category.mapper';

export function mapUsefulServiceFormDataToUsefulServiceEditCreateDto(
    usefulServiceFormData: UsefulServiceFormData,
): UsefulServiceEditCreateDto {
    return {
        category: mapUsefulServiceCategoryToUsefulServiceCategoryDto(
            usefulServiceFormData.category,
        ),
        title: usefulServiceFormData.title,
        description: usefulServiceFormData.description,
        link: usefulServiceFormData.link,
        termsOfDisctribution: usefulServiceFormData.termsOfDistribution,
        logoId: usefulServiceFormData.logoId,
    };
}
