import { UsefulServiceCategory } from '../enums';

export interface UsefulServiceFormData {
    category: UsefulServiceCategory;
    title: string | null;
    description: string | null;
    link: string | null;
    termsOfDistribution: string | null;
    logoId: string | null;
}
