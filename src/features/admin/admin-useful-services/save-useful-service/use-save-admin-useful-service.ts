import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { getSafeAdminUsefulServiceErrorMessage } from '../model';

import type {
    SaveAdminUsefulServiceMode,
    SaveAdminUsefulServiceValues,
} from './save-admin-useful-service.types';

type SaveAdminUsefulServiceOptions = {
    mode: SaveAdminUsefulServiceMode;
    usefulServiceId?: string;
    values: SaveAdminUsefulServiceValues;
};

export function useSaveAdminUsefulService() {
    const { fileRepository, usefulServiceRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Admin');

    const [isSaving, setIsSaving] = useState(false);

    async function saveUsefulService({
        mode,
        usefulServiceId,
        values,
    }: SaveAdminUsefulServiceOptions) {
        try {
            setIsSaving(true);

            const uploadedLogo = values.logoFile
                ? await fileRepository.upload(values.logoFile)
                : null;

            const formData = {
                category: values.category,
                title: values.title,
                description: values.description,
                link: values.link,
                termsOfDistribution: values.termsOfDistribution,
                logoId: uploadedLogo?.id ?? values.logoId,
            };

            if (mode === 'edit' && usefulServiceId) {
                await usefulServiceRepository.update(usefulServiceId, formData);
            } else {
                await usefulServiceRepository.create(formData);
            }

            showToast({
                type: 'success',
                message:
                    mode === 'edit'
                        ? t('usefulServicesPage.updateSuccess')
                        : t('usefulServicesPage.createSuccess'),
            });

            return true;
        } catch (error) {
            showToast({
                type: 'error',
                message: getSafeAdminUsefulServiceErrorMessage({
                    error,
                    fallback:
                        mode === 'edit'
                            ? t('usefulServicesPage.updateError')
                            : t('usefulServicesPage.createError'),
                    forbiddenFallback: t('usefulServicesPage.forbiddenError'),
                }),
            });

            return false;
        } finally {
            setIsSaving(false);
        }
    }

    return {
        isSaving,
        saveUsefulService,
    };
}
