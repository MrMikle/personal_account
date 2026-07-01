import type { UsefulServiceCategory } from '@/domain/useful-service';

export type SaveAdminUsefulServiceValues = {
    category: UsefulServiceCategory;
    description: string;
    link: string;
    logoFile: File | null;
    logoId: string | null;
    termsOfDistribution: string;
    title: string;
};

export type SaveAdminUsefulServiceMode = 'create' | 'edit';
