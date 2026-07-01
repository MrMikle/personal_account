import { UsefulServiceCategory } from '../enums';

export interface UsefulServiceListParams {
    categories?: UsefulServiceCategory[];
    page: number;
    pageSize: number;
}
