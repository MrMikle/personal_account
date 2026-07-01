import { useEffect, useMemo, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { Controller, useForm } from 'react-hook-form';

import type { SaveAdminUsefulServiceValues } from '@/features/admin/admin-useful-services/save-useful-service';

import { Button } from '@/ui/button';
import { ModalPortal } from '@/ui/modal-portal';
import { Select, type SelectOption } from '@/ui/select';
import { TextField } from '@/ui/text-field';

import { UsefulServiceCategory } from '@/domain/useful-service';

import {
    ADMIN_USEFUL_SERVICE_CATEGORY_OPTIONS,
    type AdminUsefulServiceListItem,
} from '../../model/admin-useful-services-page.helpers';

import { createAdminUsefulServiceFormSchema } from './admin-useful-service-form.schema';
import type { AdminUsefulServiceFormValues } from './admin-useful-service-form.types';

import styles from './admin-useful-service-form-modal.module.scss';

type AdminUsefulServiceFormModalLabels = {
    cancel: string;
    category: string;
    categoryRequired: string;
    close: string;
    description: string;
    descriptionRequired: string;
    link: string;
    linkRequired: string;
    logo: string;
    removeLogo: string;
    save: string;
    termsOfDistribution: string;
    termsOfDistributionRequired: string;
    title: string;
    titleRequired: string;
    uploadLogo: string;
};

type AdminUsefulServiceFormModalProps = {
    categoryLabels: Record<UsefulServiceCategory, string>;
    initialService: AdminUsefulServiceListItem | null;
    isSubmitting: boolean;
    labels: AdminUsefulServiceFormModalLabels;
    title: string;
    onClose: () => void;
    onSubmit: (values: SaveAdminUsefulServiceValues) => Promise<void>;
};

type LogoViewState = {
    fileName: string | null;
    isRemoved: boolean;
    key: string;
};

function getDefaultValues(
    initialService: AdminUsefulServiceListItem | null,
): AdminUsefulServiceFormValues {
    return {
        category: initialService?.category ?? UsefulServiceCategory.ForAll,
        description: initialService?.description ?? '',
        isLogoRemoved: false,
        link: initialService?.link ?? '',
        logoFile: null,
        termsOfDistribution: initialService?.termsOfDistribution ?? '',
        title: initialService?.title ?? '',
    };
}

function getLogoViewKey(initialService: AdminUsefulServiceListItem | null) {
    return initialService?.id ?? 'new-service';
}

export function AdminUsefulServiceFormModal({
    categoryLabels,
    initialService,
    isSubmitting,
    labels,
    title,
    onClose,
    onSubmit,
}: AdminUsefulServiceFormModalProps) {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const logoViewKey = getLogoViewKey(initialService);
    const [logoViewState, setLogoViewState] = useState<LogoViewState>({
        fileName: null,
        isRemoved: false,
        key: logoViewKey,
    });

    const schema = useMemo(
        () =>
            createAdminUsefulServiceFormSchema({
                categoryRequired: labels.categoryRequired,
                descriptionRequired: labels.descriptionRequired,
                linkRequired: labels.linkRequired,
                termsOfDistributionRequired: labels.termsOfDistributionRequired,
                titleRequired: labels.titleRequired,
            }),
        [
            labels.categoryRequired,
            labels.descriptionRequired,
            labels.linkRequired,
            labels.termsOfDistributionRequired,
            labels.titleRequired,
        ],
    );

    const {
        control,
        formState: { errors, isSubmitting: isFormSubmitting },
        handleSubmit,
        register,
        reset,
        setValue,
    } = useForm<AdminUsefulServiceFormValues>({
        defaultValues: getDefaultValues(initialService),
        resolver: zodResolver(schema),
    });

    const currentLogoViewState =
        logoViewState.key === logoViewKey
            ? logoViewState
            : {
                  fileName: null,
                  isRemoved: false,
                  key: logoViewKey,
              };

    const logoName =
        currentLogoViewState.fileName ??
        (!currentLogoViewState.isRemoved ? initialService?.logo?.name : null);

    const isFormLocked = isSubmitting || isFormSubmitting;

    const categoryOptions: SelectOption<UsefulServiceCategory>[] =
        ADMIN_USEFUL_SERVICE_CATEGORY_OPTIONS.map((category) => ({
            label: categoryLabels[category],
            value: category,
        }));

    useEffect(() => {
        reset(getDefaultValues(initialService));
    }, [initialService, reset]);

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape' && !isFormLocked) {
                onClose();
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isFormLocked, onClose]);

    function handleClose() {
        if (!isFormLocked) {
            onClose();
        }
    }

    const submitForm = handleSubmit(async (values) => {
        await onSubmit({
            category: values.category,
            title: values.title,
            description: values.description,
            link: values.link,
            termsOfDistribution: values.termsOfDistribution,
            logoFile: values.logoFile,
            logoId:
                values.logoFile || values.isLogoRemoved ? null : (initialService?.logo?.id ?? null),
        });
    });

    function handleLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        event.target.value = '';

        if (!file) {
            return;
        }

        setLogoViewState({
            fileName: file.name,
            isRemoved: false,
            key: logoViewKey,
        });

        setValue('logoFile', file, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });

        setValue('isLogoRemoved', false, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
    }

    function handleRemoveLogo() {
        setLogoViewState({
            fileName: null,
            isRemoved: true,
            key: logoViewKey,
        });

        setValue('logoFile', null, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });

        setValue('isLogoRemoved', true, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
    }

    return (
        <ModalPortal>
            <div className={styles.adminUsefulServiceFormModal} role="presentation">
                <button
                    aria-label={labels.close}
                    className={styles.adminUsefulServiceFormModal__overlay}
                    disabled={isFormLocked}
                    type="button"
                    onClick={handleClose}
                />

                <section
                    aria-modal="true"
                    className={styles.adminUsefulServiceFormModal__dialog}
                    role="dialog"
                >
                    <button
                        aria-label={labels.close}
                        className={styles.adminUsefulServiceFormModal__close}
                        disabled={isFormLocked}
                        type="button"
                        onClick={handleClose}
                    />

                    <h2 className={styles.adminUsefulServiceFormModal__title}>{title}</h2>

                    <form
                        className={styles.adminUsefulServiceFormModal__form}
                        onSubmit={submitForm}
                    >
                        <TextField
                            fullWidth
                            disabled={isFormLocked}
                            errorMessage={errors.title?.message}
                            label={labels.title}
                            {...register('title')}
                        />

                        <TextField
                            fullWidth
                            disabled={isFormLocked}
                            errorMessage={errors.link?.message}
                            label={labels.link}
                            {...register('link')}
                        />

                        <Controller
                            control={control}
                            name="category"
                            render={({ field }) => (
                                <Select
                                    fullWidth
                                    disabled={isFormLocked}
                                    errorMessage={errors.category?.message}
                                    label={labels.category}
                                    options={categoryOptions}
                                    value={field.value}
                                    onChange={(nextCategory) => {
                                        if (nextCategory) {
                                            field.onChange(nextCategory);
                                        }
                                    }}
                                />
                            )}
                        />

                        <div
                            className={[
                                styles.adminUsefulServiceFormModal__textareaField,
                                errors.description
                                    ? styles['adminUsefulServiceFormModal__textareaField--error']
                                    : null,
                                isFormLocked
                                    ? styles['adminUsefulServiceFormModal__textareaField--disabled']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                        >
                            <div className={styles.adminUsefulServiceFormModal__textareaControl}>
                                <label
                                    className={styles.adminUsefulServiceFormModal__textareaLabel}
                                    htmlFor="admin-useful-service-description"
                                >
                                    {labels.description}
                                </label>

                                <textarea
                                    className={styles.adminUsefulServiceFormModal__textarea}
                                    disabled={isFormLocked}
                                    id="admin-useful-service-description"
                                    {...register('description')}
                                />
                            </div>

                            {errors.description?.message && (
                                <p className={styles.adminUsefulServiceFormModal__supportingText}>
                                    {errors.description.message}
                                </p>
                            )}
                        </div>

                        <div
                            className={[
                                styles.adminUsefulServiceFormModal__textareaField,
                                errors.termsOfDistribution
                                    ? styles['adminUsefulServiceFormModal__textareaField--error']
                                    : null,
                                isFormLocked
                                    ? styles['adminUsefulServiceFormModal__textareaField--disabled']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                        >
                            <div className={styles.adminUsefulServiceFormModal__textareaControl}>
                                <label
                                    className={styles.adminUsefulServiceFormModal__textareaLabel}
                                    htmlFor="admin-useful-service-terms"
                                >
                                    {labels.termsOfDistribution}
                                </label>

                                <textarea
                                    className={styles.adminUsefulServiceFormModal__textarea}
                                    disabled={isFormLocked}
                                    id="admin-useful-service-terms"
                                    {...register('termsOfDistribution')}
                                />
                            </div>

                            {errors.termsOfDistribution?.message && (
                                <p className={styles.adminUsefulServiceFormModal__supportingText}>
                                    {errors.termsOfDistribution.message}
                                </p>
                            )}
                        </div>

                        <button
                            className={styles.adminUsefulServiceFormModal__logoField}
                            disabled={isFormLocked}
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <span
                                className={styles.adminUsefulServiceFormModal__logoIcon}
                                aria-hidden="true"
                            />

                            {logoName ? (
                                <>
                                    <span className={styles.adminUsefulServiceFormModal__logoName}>
                                        {logoName}
                                    </span>

                                    <span
                                        aria-label={labels.removeLogo}
                                        className={styles.adminUsefulServiceFormModal__logoRemove}
                                        role="button"
                                        tabIndex={0}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            handleRemoveLogo();
                                        }}
                                        onKeyDown={(event) => {
                                            if (event.key === 'Enter' || event.key === ' ') {
                                                event.preventDefault();
                                                event.stopPropagation();
                                                handleRemoveLogo();
                                            }
                                        }}
                                    />
                                </>
                            ) : (
                                <span
                                    className={styles.adminUsefulServiceFormModal__logoPlaceholder}
                                >
                                    {labels.uploadLogo}
                                </span>
                            )}
                        </button>

                        <input
                            ref={fileInputRef}
                            hidden
                            accept="image/*"
                            disabled={isFormLocked}
                            type="file"
                            onChange={handleLogoChange}
                        />

                        <div className={styles.adminUsefulServiceFormModal__actions}>
                            <Button disabled={isFormLocked} type="submit">
                                {labels.save}
                            </Button>

                            <Button
                                disabled={isFormLocked}
                                type="button"
                                variant="plain"
                                onClick={handleClose}
                            >
                                {labels.cancel}
                            </Button>
                        </div>
                    </form>
                </section>
            </div>
        </ModalPortal>
    );
}
