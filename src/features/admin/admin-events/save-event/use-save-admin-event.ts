import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { EventAuditory, EventType } from '@/domain/event';

import { getSafeAdminEventErrorMessage } from '../model';

import type { SaveAdminEventMode, SaveAdminEventValues } from './save-admin-event.types';

type SaveAdminEventOptions = {
    eventId?: string;
    mode: SaveAdminEventMode;
    values: SaveAdminEventValues;
};

export function useSaveAdminEvent() {
    const { eventRepository, fileRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Admin');

    const [isSaving, setIsSaving] = useState(false);

    async function saveEvent({ eventId, mode, values }: SaveAdminEventOptions) {
        try {
            setIsSaving(true);

            const uploadedPicture = values.pictureFile
                ? await fileRepository.upload(values.pictureFile)
                : null;

            const eventData = {
                title: values.title,
                description: values.description,
                digestText: values.isDigestNeeded ? values.digestText : null,
                pictureId: uploadedPicture?.id ?? values.pictureId,
                isTimeFromNeeded: values.isTimeFromNeeded,
                dateTimeFrom: values.dateTimeFrom,
                isTimeToNeeded: values.isTimeToNeeded,
                dateTimeTo: values.dateTimeTo,
                link: values.format === 'Online' ? values.link : null,
                addressName: values.format === 'Offline' ? values.addressName : null,
                latitude: values.format === 'Offline' ? values.latitude : null,
                longitude: values.format === 'Offline' ? values.longitude : null,
                auditory: values.type === EventType.Open ? EventAuditory.All : values.auditory,
                isRegistrationRequired: values.isRegistrationRequired,
                registrationLastDate: values.isRegistrationRequired
                    ? values.registrationLastDate
                    : null,
                isDigestNeeded: values.isDigestNeeded,
                notificationText: values.notificationText,
                type: values.type,
                format: values.format,
            };

            if (mode === 'edit' && eventId) {
                await eventRepository.update({
                    ...eventData,
                    id: eventId,
                });
            } else {
                await eventRepository.create(eventData);
            }

            showToast({
                type: 'success',
                message:
                    mode === 'edit'
                        ? t('eventsPage.form.updateSuccess')
                        : t('eventsPage.form.createSuccess'),
            });

            return true;
        } catch (error) {
            showToast({
                type: 'error',
                message: getSafeAdminEventErrorMessage({
                    error,
                    fallback:
                        mode === 'edit'
                            ? t('eventsPage.form.updateError')
                            : t('eventsPage.form.createError'),
                    forbiddenFallback: t('eventsPage.forbiddenError'),
                }),
            });

            return false;
        } finally {
            setIsSaving(false);
        }
    }

    return {
        isSaving,
        saveEvent,
    };
}
