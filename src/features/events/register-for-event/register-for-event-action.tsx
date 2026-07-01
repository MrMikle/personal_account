'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { Button } from '@/ui/button';

import type { Event } from '@/domain/event';

import {
    EVENT_REGISTRATION_CLOSED_SERVER_MESSAGE,
    getServerErrorMessage,
    isEventRegistrationFinished,
} from './model/event-registration.helpers';
import type { ExternalRegistrationFormValues } from './model/event-registration.types';
import { ExternalRegistrationModal } from './external-registration-modal';

import styles from './register-for-event-action.module.scss';

type RegisterForEventActionProps = {
    event: Event;
    isAuthenticated: boolean;
};

export function RegisterForEventAction({ event, isAuthenticated }: RegisterForEventActionProps) {
    const { eventRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Events');

    const [isParticipant, setIsParticipant] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);
    const [isExternalRegistrationOpen, setIsExternalRegistrationOpen] = useState(false);

    const isRegistrationFinished = isEventRegistrationFinished(event.registrationLastDate);

    useEffect(() => {
        if (!isAuthenticated || !event.isRegistrationRequired) {
            return undefined;
        }

        let isCancelled = false;

        async function loadParticipation() {
            try {
                const participationValue = await eventRepository.isParticipant(event.id);

                if (!isCancelled) {
                    setIsParticipant(participationValue);
                }
            } catch {
                if (!isCancelled) {
                    setIsParticipant(false);
                }
            }
        }

        void loadParticipation();

        return () => {
            isCancelled = true;
        };
    }, [event.id, event.isRegistrationRequired, eventRepository, isAuthenticated]);

    function getRegistrationErrorToastMessage(error: unknown) {
        const serverMessage = getServerErrorMessage(error);

        if (!serverMessage) {
            return t('registration.error');
        }

        if (serverMessage === EVENT_REGISTRATION_CLOSED_SERVER_MESSAGE) {
            return t('registration.closed');
        }

        return `${t('registration.error')}: ${serverMessage}`;
    }

    async function handleInnerRegistration() {
        if (isRegistrationFinished) {
            showToast({
                type: 'error',
                message: t('registration.closed'),
            });

            return;
        }

        try {
            setIsRegistering(true);

            await eventRepository.registerInner({
                eventId: event.id,
            });

            setIsParticipant(true);

            showToast({
                type: 'success',
                message: t('registration.success'),
            });
        } catch (error) {
            showToast({
                type: 'error',
                message: getRegistrationErrorToastMessage(error),
            });
        } finally {
            setIsRegistering(false);
        }
    }

    function handleRegisterClick() {
        if (isParticipant) {
            return;
        }

        if (isAuthenticated) {
            void handleInnerRegistration();

            return;
        }

        setIsExternalRegistrationOpen(true);
    }

    async function handleExternalRegistration(values: ExternalRegistrationFormValues) {
        if (isRegistrationFinished) {
            showToast({
                type: 'error',
                message: t('registration.closed'),
            });

            setIsExternalRegistrationOpen(false);

            return;
        }

        try {
            setIsRegistering(true);

            await eventRepository.registerExternal({
                additionalInfo: values.additionalInfo,
                email: values.email,
                eventId: event.id,
                name: values.name,
                phone: values.phone,
            });

            setIsParticipant(true);
            setIsExternalRegistrationOpen(false);

            showToast({
                type: 'success',
                message: t('registration.success'),
            });
        } catch (error) {
            showToast({
                type: 'error',
                message: getRegistrationErrorToastMessage(error),
            });
        } finally {
            setIsRegistering(false);
        }
    }

    if (!event.isRegistrationRequired) {
        return null;
    }

    return (
        <>
            {isRegistrationFinished ? (
                <Button
                    disabled
                    className={styles.registerForEventAction__registrationClosedButton}
                    type="button"
                    variant="plain"
                >
                    {t('registration.closedShort')}
                </Button>
            ) : isParticipant ? (
                <Button
                    aria-disabled="true"
                    className={styles.registerForEventAction__participatingButton}
                    type="button"
                    variant="plain"
                >
                    {t('registration.participating')}
                </Button>
            ) : (
                <Button
                    className={styles.registerForEventAction__registerButton}
                    disabled={isRegistering}
                    type="button"
                    onClick={handleRegisterClick}
                >
                    {t('registration.register')}
                </Button>
            )}

            <ExternalRegistrationModal
                isOpen={isExternalRegistrationOpen}
                isSubmitting={isRegistering}
                onClose={() => setIsExternalRegistrationOpen(false)}
                onSubmit={handleExternalRegistration}
            />
        </>
    );
}
