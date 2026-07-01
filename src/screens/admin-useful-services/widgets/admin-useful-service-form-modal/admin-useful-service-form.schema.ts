import { z } from 'zod';

import { UsefulServiceCategory } from '@/domain/useful-service';

type AdminUsefulServiceFormSchemaMessages = {
    categoryRequired: string;
    descriptionRequired: string;
    linkRequired: string;
    termsOfDistributionRequired: string;
    titleRequired: string;
};

function isUsefulServiceCategory(value: unknown): value is UsefulServiceCategory {
    return Object.values(UsefulServiceCategory).includes(value as UsefulServiceCategory);
}

export function createAdminUsefulServiceFormSchema(messages: AdminUsefulServiceFormSchemaMessages) {
    return z.object({
        category: z.custom<UsefulServiceCategory>(isUsefulServiceCategory, {
            message: messages.categoryRequired,
        }),
        description: z.string().trim().min(1, {
            message: messages.descriptionRequired,
        }),
        isLogoRemoved: z.boolean(),
        link: z.string().trim().min(1, {
            message: messages.linkRequired,
        }),
        logoFile: z.custom<File>().nullable(),
        termsOfDistribution: z.string().trim().min(1, {
            message: messages.termsOfDistributionRequired,
        }),
        title: z.string().trim().min(1, {
            message: messages.titleRequired,
        }),
    });
}
