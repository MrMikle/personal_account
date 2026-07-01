import type { UsefulServiceCategory } from '@/domain/useful-service';

export type AdminUsefulServiceFormValues = {
    category: UsefulServiceCategory;
    description: string;
    isLogoRemoved: boolean;
    link: string;
    logoFile: File | null;
    termsOfDistribution: string;
    title: string;
};
