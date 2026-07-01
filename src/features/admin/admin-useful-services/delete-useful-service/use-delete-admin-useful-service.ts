import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { getSafeAdminUsefulServiceErrorMessage } from '../model';

export function useDeleteAdminUsefulService() {
    const { usefulServiceRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Admin');

    const [deletingId, setDeletingId] = useState<string | null>(null);

    async function deleteUsefulService(usefulServiceId: string) {
        try {
            setDeletingId(usefulServiceId);

            await usefulServiceRepository.deleteById(usefulServiceId);

            showToast({
                type: 'success',
                message: t('usefulServicesPage.deleteSuccess'),
            });

            return true;
        } catch (error) {
            showToast({
                type: 'error',
                message: getSafeAdminUsefulServiceErrorMessage({
                    error,
                    fallback: t('usefulServicesPage.deleteError'),
                    forbiddenFallback: t('usefulServicesPage.forbiddenError'),
                }),
            });

            return false;
        } finally {
            setDeletingId(null);
        }
    }

    return {
        deletingId,
        deleteUsefulService,
    };
}
