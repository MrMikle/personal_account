import type { PagedList } from '@/domain/common';
import type {
    UsefulService,
    UsefulServiceFormData,
    UsefulServiceListParams,
    UsefulServiceRepository,
} from '@/domain/useful-service';

import { API_ROUTES, type AuthenticatedHttpClient, createPathWithSearchParams } from '@/data/api';
import { usefulServiceDtoPagedListSchema } from '@/data/dto/useful-service';
import { mapPagedListDtoToPagedList } from '@/data/mappers/common';
import {
    mapUsefulServiceDtoToUsefulService,
    mapUsefulServiceFormDataToUsefulServiceEditCreateDto,
    mapUsefulServiceListParamsToSearchParams,
} from '@/data/mappers/useful-service';

export class ApiUsefulServiceRepository implements UsefulServiceRepository {
    public constructor(private readonly authenticatedHttpClient: AuthenticatedHttpClient) {}

    public async getList(params: UsefulServiceListParams): Promise<PagedList<UsefulService>> {
        const searchParams = mapUsefulServiceListParamsToSearchParams(params);
        const path = createPathWithSearchParams(API_ROUTES.usefulServices.getList, searchParams);

        const response = await this.authenticatedHttpClient.request<unknown>(path);

        const usefulServiceDtoPagedList = usefulServiceDtoPagedListSchema.parse(response);

        return mapPagedListDtoToPagedList(
            usefulServiceDtoPagedList,
            mapUsefulServiceDtoToUsefulService,
        );
    }

    public async create(usefulServiceFormData: UsefulServiceFormData): Promise<void> {
        const usefulServiceEditCreateDto =
            mapUsefulServiceFormDataToUsefulServiceEditCreateDto(usefulServiceFormData);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.usefulServices.create, {
            method: 'POST',
            body: usefulServiceEditCreateDto,
        });
    }

    public async update(
        usefulServiceId: string,
        usefulServiceFormData: UsefulServiceFormData,
    ): Promise<void> {
        const usefulServiceEditCreateDto =
            mapUsefulServiceFormDataToUsefulServiceEditCreateDto(usefulServiceFormData);

        await this.authenticatedHttpClient.request<void>(
            API_ROUTES.usefulServices.update(usefulServiceId),
            {
                method: 'PUT',
                body: usefulServiceEditCreateDto,
            },
        );
    }

    public async deleteById(usefulServiceId: string): Promise<void> {
        await this.authenticatedHttpClient.request<void>(
            API_ROUTES.usefulServices.deleteById(usefulServiceId),
            {
                method: 'DELETE',
            },
        );
    }
}
