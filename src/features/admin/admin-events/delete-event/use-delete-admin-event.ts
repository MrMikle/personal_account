import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { getSafeAdminEventErrorMessage } from '../model';

export function useDeleteAdminEvent() {
    const { eventRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Admin');

    const [deletingId, setDeletingId] = useState<string | null>(null);

    async function deleteEvent(eventId: string) {
        try {
            setDeletingId(eventId);

            await eventRepository.deleteById(eventId);

            showToast({
                type: 'success',
                message: t('eventsPage.deleteSuccess'),
            });

            return true;
        } catch (error) {
            showToast({
                type: 'error',
                message: getSafeAdminEventErrorMessage({
                    error,
                    fallback: t('eventsPage.deleteError'),
                    forbiddenFallback: t('eventsPage.forbiddenError'),
                }),
            });

            return false;
        } finally {
            setDeletingId(null);
        }
    }

    return {
        deletingId,
        deleteEvent,
    };
}
