import type { UsefulServiceListParams } from '@/domain/useful-service';

import { mapUsefulServiceCategoryToUsefulServiceCategoryDto } from './useful-service-category.mapper';

export function mapUsefulServiceListParamsToSearchParams(
    params: UsefulServiceListParams,
): URLSearchParams {
    const searchParams = new URLSearchParams();

    params.categories?.forEach((category) => {
        searchParams.append(
            'categories',
            mapUsefulServiceCategoryToUsefulServiceCategoryDto(category),
        );
    });

    searchParams.set('page', params.page.toString());
    searchParams.set('pageSize', params.pageSize.toString());

    return searchParams;
}
