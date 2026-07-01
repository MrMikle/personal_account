import { AppFile } from '@/domain/file';

import { UsefulServiceCategory } from '../enums';

export interface UsefulService {
    id: string;
    category: UsefulServiceCategory;
    title: string | null;
    description: string | null;
    link: string | null;
    termsOfDistribution: string | null;
    logo: AppFile | null;
}
