'use client';

import { useEffect, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@/ui/button';
import { ModalPortal } from '@/ui/modal-portal';
import { TextField } from '@/ui/text-field';

import {
    formatRussianPhoneDigits,
    getEmptyRussianPhoneMask,
    getRussianPhoneDigits,
    hasRussianPhoneInputDigits,
} from './model/event-registration.helpers';
import type { ExternalRegistrationFormValues } from './model/event-registration.types';
import { createExternalRegistrationFormSchema } from './model/external-registration-form.schema';

import styles from './external-registration-modal.module.scss';

type ExternalRegistrationModalProps = {
    isOpen: boolean;
    isSubmitting: boolean;
    onClose: () => void;
    onSubmit: (values: ExternalRegistrationFormValues) => Promise<void>;
};

export function ExternalRegistrationModal({
    isOpen,
    isSubmitting,
    onClose,
    onSubmit,
}: ExternalRegistrationModalProps) {
    const t = useTranslations('Events');

    const schema = useMemo(
        () =>
            createExternalRegistrationFormSchema({
                emailRequired: t('registration.validation.emailRequired'),
                invalidEmail: t('registration.validation.invalidEmail'),
                invalidPhone: t('registration.validation.invalidPhone'),
                nameRequired: t('registration.validation.nameRequired'),
                phoneRequired: t('registration.validation.phoneRequired'),
            }),
        [t],
    );

    const {
        control,
        formState: { errors },
        handleSubmit,
        register,
        reset,
    } = useForm<ExternalRegistrationFormValues>({
        defaultValues: {
            additionalInfo: '',
            email: '',
            name: '',
            phone: '',
        },
        resolver: zodResolver(schema),
    });

    useEffect(() => {
        if (!isOpen) {
            reset();
        }
    }, [isOpen, reset]);

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                onClose();
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }

    const additionalInfoFieldClassName = [
        styles.externalRegistrationModal__textareaField,
        errors.additionalInfo ? styles['externalRegistrationModal__textareaField--error'] : null,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <ModalPortal>
            <div className={styles.externalRegistrationModal} role="presentation">
                <button
                    aria-label={t('registration.close')}
                    className={styles.externalRegistrationModal__overlay}
                    type="button"
                    onClick={onClose}
                />

                <section
                    aria-modal="true"
                    className={styles.externalRegistrationModal__dialog}
                    role="dialog"
                >
                    <button
                        aria-label={t('registration.close')}
                        className={styles.externalRegistrationModal__close}
                        type="button"
                        onClick={onClose}
                    />

                    <h2 className={styles.externalRegistrationModal__title}>
                        {t('registration.title')}
                    </h2>

                    <form
                        className={styles.externalRegistrationModal__form}
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        <TextField
                            fullWidth
                            errorMessage={errors.name?.message}
                            label={t('registration.name')}
                            {...register('name')}
                        />

                        <Controller
                            control={control}
                            name="phone"
                            render={({ field }) => (
                                <TextField
                                    fullWidth
                                    errorMessage={errors.phone?.message}
                                    inputMode="numeric"
                                    label={t('registration.phone')}
                                    placeholder={getEmptyRussianPhoneMask()}
                                    value={field.value}
                                    onBlur={() => {
                                        if (!hasRussianPhoneInputDigits(field.value)) {
                                            field.onChange('');
                                        }

                                        field.onBlur();
                                    }}
                                    onChange={(event) => {
                                        const inputType = (event.nativeEvent as InputEvent)
                                            .inputType;
                                        const previousDigits = getRussianPhoneDigits(field.value);
                                        const nextDigits = getRussianPhoneDigits(
                                            event.target.value,
                                        );

                                        const isDeleteAction =
                                            inputType === 'deleteContentBackward' ||
                                            inputType === 'deleteContentForward';

                                        if (
                                            isDeleteAction &&
                                            nextDigits.length >= previousDigits.length
                                        ) {
                                            const digitsAfterDelete = previousDigits.slice(0, -1);

                                            field.onChange(
                                                digitsAfterDelete
                                                    ? formatRussianPhoneDigits(digitsAfterDelete)
                                                    : getEmptyRussianPhoneMask(),
                                            );

                                            return;
                                        }

                                        field.onChange(
                                            nextDigits
                                                ? formatRussianPhoneDigits(nextDigits)
                                                : getEmptyRussianPhoneMask(),
                                        );
                                    }}
                                    onFocus={() => {
                                        if (!field.value) {
                                            field.onChange(getEmptyRussianPhoneMask());
                                        }
                                    }}
                                />
                            )}
                        />

                        <TextField
                            fullWidth
                            errorMessage={errors.email?.message}
                            label={t('registration.email')}
                            type="email"
                            {...register('email')}
                        />

                        <div className={additionalInfoFieldClassName}>
                            <div className={styles.externalRegistrationModal__textareaControl}>
                                <label
                                    className={styles.externalRegistrationModal__textareaLabel}
                                    htmlFor="external-registration-additional-info"
                                >
                                    {t('registration.additionalInfo')}
                                </label>

                                <textarea
                                    className={styles.externalRegistrationModal__textarea}
                                    id="external-registration-additional-info"
                                    {...register('additionalInfo')}
                                />
                            </div>

                            {errors.additionalInfo?.message && (
                                <p
                                    className={
                                        styles.externalRegistrationModal__textareaSupportingText
                                    }
                                >
                                    {errors.additionalInfo.message}
                                </p>
                            )}
                        </div>

                        <div className={styles.externalRegistrationModal__actions}>
                            <Button disabled={isSubmitting} type="submit">
                                {t('registration.save')}
                            </Button>

                            <Button
                                disabled={isSubmitting}
                                type="button"
                                variant="plain"
                                onClick={onClose}
                            >
                                {t('registration.cancel')}
                            </Button>
                        </div>
                    </form>
                </section>
            </div>
        </ModalPortal>
    );
}
