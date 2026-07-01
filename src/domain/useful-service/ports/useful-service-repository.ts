import { PagedList } from '@/domain/common';

import type { UsefulService, UsefulServiceFormData, UsefulServiceListParams } from '../model';

export interface UsefulServiceRepository {
    getList(params: UsefulServiceListParams): Promise<PagedList<UsefulService>>;
    create(usefulServiceFormData: UsefulServiceFormData): Promise<void>;
    update(usefulServiceId: string, usefulServiceFormData: UsefulServiceFormData): Promise<void>;
    deleteById(usefulServiceId: string): Promise<void>;
}
