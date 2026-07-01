import { UsefulServiceCategory } from '@/domain/useful-service';

import type { UsefulServiceCategoryDto } from '@/data/dto/useful-service';

const usefulServiceCategoryDtoToDomainMap: Record<UsefulServiceCategoryDto, UsefulServiceCategory> =
    {
        ForAll: UsefulServiceCategory.ForAll,
        Students: UsefulServiceCategory.Students,
        Employees: UsefulServiceCategory.Employees,
    };

const usefulServiceCategoryToDtoMap: Record<UsefulServiceCategory, UsefulServiceCategoryDto> = {
    [UsefulServiceCategory.ForAll]: 'ForAll',
    [UsefulServiceCategory.Students]: 'Students',
    [UsefulServiceCategory.Employees]: 'Employees',
};

export function mapUsefulServiceCategoryDtoToUsefulServiceCategory(
    dto: UsefulServiceCategoryDto,
): UsefulServiceCategory {
    return usefulServiceCategoryDtoToDomainMap[dto];
}

export function mapUsefulServiceCategoryToUsefulServiceCategoryDto(
    category: UsefulServiceCategory,
): UsefulServiceCategoryDto {
    return usefulServiceCategoryToDtoMap[category];
}
