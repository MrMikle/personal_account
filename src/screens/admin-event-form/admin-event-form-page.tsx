'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';

import { useDependencies } from '@/app/providers';

import { useSaveAdminEvent } from '@/features/admin/admin-events/save-event';

import { Button } from '@/ui/button';
import { DatePicker } from '@/ui/date-picker';
import { Select, type SelectOption } from '@/ui/select';
import { Switch } from '@/ui/switch';
import { TextField } from '@/ui/text-field';

import { EventAuditory, EventFormat, EventType } from '@/domain/event';

import {
    getDefaultAdminEventFormValues,
    mapAdminEventFormValuesToSaveValues,
} from './model/admin-event-form.helpers';
import { createAdminEventFormSchema } from './model/admin-event-form.schema';
import type {
    AddressSuggestion,
    AdminEventFormMode,
    AdminEventFormValues,
} from './model/admin-event-form.types';
import { AdminEventRichTextField } from './ui/admin-event-rich-text-field';

import styles from './admin-event-form-page.module.scss';

type AdminEventFormPageProps = {
    mode: AdminEventFormMode;
    eventId?: string;
};

type PictureViewState = {
    fileName: string | null;
    isRemoved: boolean;
    key: string;
};

const CALENDAR_PLUS_ICON_SRC = '/icons/events/calendar-plus.svg';

function getPictureViewKey(mode: AdminEventFormMode, eventId?: string) {
    return mode === 'edit' && eventId ? eventId : 'new-event';
}

export function AdminEventFormPage({ eventId, mode }: AdminEventFormPageProps) {
    const { eventRepository } = useDependencies();
    const saveEvent = useSaveAdminEvent();

    const router = useRouter();
    const t = useTranslations('Admin');
    const locale = useLocale();

    const datePickerLocale = locale === 'en' ? 'en' : 'ru';
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const pictureViewKey = getPictureViewKey(mode, eventId);

    const [isLoading, setIsLoading] = useState(mode === 'edit');
    const [hasLoadError, setHasLoadError] = useState(false);
    const [initialPictureName, setInitialPictureName] = useState<string | null>(null);
    const [pictureViewState, setPictureViewState] = useState<PictureViewState>({
        fileName: null,
        isRemoved: false,
        key: pictureViewKey,
    });

    const richTextLabels = {
        blockFormat: t('eventsPage.form.richText.blockFormat'),
        blocks: {
            paragraph: t('eventsPage.form.richText.blocks.paragraph'),
            heading3: t('eventsPage.form.richText.blocks.heading3'),
            heading4: t('eventsPage.form.richText.blocks.heading4'),
            quote: t('eventsPage.form.richText.blocks.quote'),
        },
        buttons: {
            bold: t('eventsPage.form.richText.buttons.bold'),
            italic: t('eventsPage.form.richText.buttons.italic'),
            underline: t('eventsPage.form.richText.buttons.underline'),
            strike: t('eventsPage.form.richText.buttons.strike'),
            unorderedList: t('eventsPage.form.richText.buttons.unorderedList'),
            orderedList: t('eventsPage.form.richText.buttons.orderedList'),
            link: t('eventsPage.form.richText.buttons.link'),
            removeFormat: t('eventsPage.form.richText.buttons.removeFormat'),
        },
        linkDialog: {
            title: t('eventsPage.form.richText.linkDialog.title'),
            label: t('eventsPage.form.richText.linkDialog.label'),
            placeholder: t('eventsPage.form.richText.linkDialog.placeholder'),
            save: t('eventsPage.form.richText.linkDialog.save'),
            cancel: t('eventsPage.form.richText.linkDialog.cancel'),
            remove: t('eventsPage.form.richText.linkDialog.remove'),
            close: t('eventsPage.form.richText.linkDialog.close'),
        },
    };

    const schema = useMemo(
        () =>
            createAdminEventFormSchema({
                addressRequired: t('eventsPage.form.validation.addressRequired'),
                auditoryRequired: t('eventsPage.form.validation.auditoryRequired'),
                dateEndAfterStart: t('eventsPage.form.validation.dateEndAfterStart'),
                dateFromRequired: t('eventsPage.form.validation.dateFromRequired'),
                dateToRequired: t('eventsPage.form.validation.dateToRequired'),
                digestTextRequired: t('eventsPage.form.validation.digestTextRequired'),
                eventTypeRequired: t('eventsPage.form.validation.eventTypeRequired'),
                formatRequired: t('eventsPage.form.validation.formatRequired'),
                latitudeRequired: t('eventsPage.form.validation.latitudeRequired'),
                linkRequired: t('eventsPage.form.validation.linkRequired'),
                longitudeRequired: t('eventsPage.form.validation.longitudeRequired'),
                registrationLastDateRequired: t(
                    'eventsPage.form.validation.registrationLastDateRequired',
                ),
                titleRequired: t('eventsPage.form.validation.titleRequired'),
            }),
        [t],
    );

    const {
        control,
        formState: { errors, isSubmitting },
        handleSubmit,
        register,
        reset,
        setValue,
    } = useForm<AdminEventFormValues>({
        defaultValues: getDefaultAdminEventFormValues(),
        resolver: zodResolver(schema),
    });

    const eventType = useWatch({ control, name: 'type' });
    const eventFormat = useWatch({ control, name: 'format' });
    const isTimeFromNeeded = useWatch({ control, name: 'isTimeFromNeeded' });
    const isTimeToNeeded = useWatch({ control, name: 'isTimeToNeeded' });
    const isRegistrationRequired = useWatch({ control, name: 'isRegistrationRequired' });
    const isDigestNeeded = useWatch({ control, name: 'isDigestNeeded' });

    const isFormLocked = isLoading || saveEvent.isSaving || isSubmitting;
    const pageTitle =
        mode === 'edit' ? t('eventsPage.form.editTitle') : t('eventsPage.form.createTitle');

    const richTextFieldKeyPrefix = `${eventId ?? 'create'}-${isLoading ? 'loading' : 'ready'}`;

    const currentPictureViewState =
        pictureViewState.key === pictureViewKey
            ? pictureViewState
            : {
                  fileName: null,
                  isRemoved: false,
                  key: pictureViewKey,
              };

    const pictureName =
        currentPictureViewState.fileName ??
        (!currentPictureViewState.isRemoved ? initialPictureName : null);

    const eventTypeOptions: SelectOption<EventType>[] = [
        {
            value: EventType.Open,
            label: t('eventsPage.types.Open'),
        },
        {
            value: EventType.Close,
            label: t('eventsPage.types.Close'),
        },
    ];

    const eventAuditoryOptions: SelectOption<EventAuditory>[] = [
        {
            value: EventAuditory.All,
            label: t('eventsPage.auditories.All'),
        },
        {
            value: EventAuditory.Students,
            label: t('eventsPage.auditories.Students'),
        },
        {
            value: EventAuditory.Employees,
            label: t('eventsPage.auditories.Employees'),
        },
    ];

    const eventFormatOptions: SelectOption<EventFormat>[] = [
        {
            value: EventFormat.Offline,
            label: t('eventsPage.formats.Offline'),
        },
        {
            value: EventFormat.Online,
            label: t('eventsPage.formats.Online'),
        },
    ];

    const loadEvent = useCallback(
        async (isActive: () => boolean) => {
            if (mode !== 'edit' || !eventId) {
                return;
            }

            try {
                const event = await eventRepository.getAdminById(eventId);

                if (!isActive()) {
                    return;
                }

                reset(getDefaultAdminEventFormValues(event));
                setInitialPictureName(event.picture?.name ?? null);
            } catch {
                if (!isActive()) {
                    return;
                }

                setHasLoadError(true);
            } finally {
                if (isActive()) {
                    setIsLoading(false);
                }
            }
        },
        [eventId, eventRepository, mode, reset],
    );

    useEffect(() => {
        let isActive = true;

        const timeoutId = window.setTimeout(() => {
            void loadEvent(() => isActive);
        }, 0);

        return () => {
            isActive = false;
            window.clearTimeout(timeoutId);
        };
    }, [loadEvent]);

    async function loadAddressSuggestion(query: string) {
        const trimmedQuery = query.trim();

        if (trimmedQuery.length < 3) {
            return;
        }

        try {
            const response = await fetch(
                `/api/address-suggestions?query=${encodeURIComponent(trimmedQuery)}`,
            );

            const data = (await response.json()) as { suggestions?: AddressSuggestion[] };
            const suggestion = data.suggestions?.[0];

            if (!suggestion) {
                return;
            }

            setValue('addressName', suggestion.addressName, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
            });
            setValue('latitude', suggestion.latitude, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
            });
            setValue('longitude', suggestion.longitude, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
            });
        } catch {}
    }

    function handlePictureChange(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        event.target.value = '';

        if (!file) {
            return;
        }

        setPictureViewState({
            fileName: file.name,
            isRemoved: false,
            key: pictureViewKey,
        });

        setValue('pictureFile', file, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });

        setValue('isPictureRemoved', false, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
    }

    function handleRemovePicture() {
        setPictureViewState({
            fileName: null,
            isRemoved: true,
            key: pictureViewKey,
        });

        setValue('pictureFile', null, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });

        setValue('pictureId', null, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });

        setValue('isPictureRemoved', true, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
    }

    function handleCancel() {
        router.push(mode === 'edit' && eventId ? `/admin/events/${eventId}` : '/admin/events');
    }

    const submitForm = handleSubmit(async (values) => {
        const isSaved = await saveEvent.saveEvent({
            eventId,
            mode,
            values: mapAdminEventFormValuesToSaveValues(values),
        });

        if (!isSaved) {
            return;
        }

        router.push(mode === 'edit' && eventId ? `/admin/events/${eventId}` : '/admin/events');
    });

    if (hasLoadError) {
        return (
            <section className={styles.adminEventFormPage}>
                <h1 className={styles.adminEventFormPage__title}>{t('title')}</h1>
                <p className={styles.adminEventFormPage__message}>
                    {t('eventsPage.form.loadError')}
                </p>
            </section>
        );
    }

    return (
        <section className={styles.adminEventFormPage} aria-busy={isLoading}>
            <header className={styles.adminEventFormPage__header}>
                <h1 className={styles.adminEventFormPage__title}>{t('title')}</h1>

                <nav className={styles.adminEventFormPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.adminEventFormPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.adminEventFormPage__breadcrumbSeparator}>/</span>

                    <Link className={styles.adminEventFormPage__breadcrumbLink} href="/admin">
                        {t('title')}
                    </Link>

                    <span className={styles.adminEventFormPage__breadcrumbSeparator}>/</span>

                    <Link
                        className={styles.adminEventFormPage__breadcrumbLink}
                        href="/admin/events"
                    >
                        {t('eventsPage.title')}
                    </Link>

                    <span className={styles.adminEventFormPage__breadcrumbSeparator}>/</span>

                    <span
                        aria-current="page"
                        className={styles.adminEventFormPage__breadcrumbCurrent}
                    >
                        {pageTitle}
                    </span>
                </nav>

                <h2 className={styles.adminEventFormPage__subtitle}>{pageTitle}</h2>
            </header>

            <form className={styles.adminEventFormPage__card} onSubmit={submitForm}>
                <TextField
                    fullWidth
                    disabled={isFormLocked}
                    errorMessage={errors.title?.message}
                    label={t('eventsPage.form.title')}
                    {...register('title')}
                />

                <Controller
                    control={control}
                    name="description"
                    render={({ field }) => (
                        <AdminEventRichTextField
                            key={`${richTextFieldKeyPrefix}-description`}
                            disabled={isFormLocked}
                            errorMessage={errors.description?.message}
                            id="admin-event-description"
                            label={t('eventsPage.form.description')}
                            labels={richTextLabels}
                            value={field.value}
                            onBlur={field.onBlur}
                            onChange={field.onChange}
                        />
                    )}
                />

                <div className={styles.adminEventFormPage__dateRow}>
                    <div className={styles.adminEventFormPage__dateWithSwitch}>
                        <Controller
                            control={control}
                            name="dateTimeFrom"
                            render={({ field, fieldState }) => (
                                <DatePicker
                                    calendarLabel={t('eventsPage.calendar')}
                                    clearLabel={t('eventsPage.clearDate')}
                                    errorMessage={fieldState.error?.message}
                                    className={styles.adminEventFormPage__datePicker}
                                    iconSrc={CALENDAR_PLUS_ICON_SRC}
                                    label={t('eventsPage.form.dateFrom')}
                                    locale={datePickerLocale}
                                    mode={isTimeFromNeeded ? 'dateTime' : 'date'}
                                    placeholder={
                                        isTimeFromNeeded
                                            ? t('eventsPage.form.dateTimePlaceholder')
                                            : t('eventsPage.form.datePlaceholder')
                                    }
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name="isTimeFromNeeded"
                            render={({ field }) => (
                                <Switch
                                    checked={field.value}
                                    disabled={isFormLocked}
                                    label={t('eventsPage.form.time')}
                                    labelPosition="top"
                                    onBlur={field.onBlur}
                                    onChange={(event) => field.onChange(event.target.checked)}
                                />
                            )}
                        />
                    </div>

                    <div className={styles.adminEventFormPage__dateWithSwitch}>
                        <Controller
                            control={control}
                            name="dateTimeTo"
                            render={({ field, fieldState }) => (
                                <DatePicker
                                    calendarLabel={t('eventsPage.calendar')}
                                    clearLabel={t('eventsPage.clearDate')}
                                    errorMessage={fieldState.error?.message}
                                    className={styles.adminEventFormPage__datePicker}
                                    iconSrc={CALENDAR_PLUS_ICON_SRC}
                                    label={t('eventsPage.form.dateTo')}
                                    locale={datePickerLocale}
                                    mode={isTimeToNeeded ? 'dateTime' : 'date'}
                                    placeholder={
                                        isTimeToNeeded
                                            ? t('eventsPage.form.dateTimePlaceholder')
                                            : t('eventsPage.form.datePlaceholder')
                                    }
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name="isTimeToNeeded"
                            render={({ field }) => (
                                <Switch
                                    checked={field.value}
                                    disabled={isFormLocked}
                                    label={t('eventsPage.form.time')}
                                    labelPosition="top"
                                    onBlur={field.onBlur}
                                    onChange={(event) => field.onChange(event.target.checked)}
                                />
                            )}
                        />
                    </div>
                </div>

                <div
                    className={[
                        styles.adminEventFormPage__typeAudienceRow,
                        eventType === EventType.Open
                            ? styles['adminEventFormPage__typeAudienceRow--single']
                            : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    <Controller
                        control={control}
                        name="type"
                        render={({ field }) => (
                            <Select
                                fullWidth
                                disabled={isFormLocked}
                                errorMessage={errors.type?.message}
                                label={t('eventsPage.form.eventType')}
                                options={eventTypeOptions}
                                value={field.value}
                                onChange={(nextType) => {
                                    if (!nextType) {
                                        return;
                                    }

                                    field.onChange(nextType);

                                    if (nextType === EventType.Open) {
                                        setValue('auditory', EventAuditory.All, {
                                            shouldDirty: true,
                                            shouldTouch: true,
                                            shouldValidate: true,
                                        });
                                    }
                                }}
                            />
                        )}
                    />

                    {eventType === EventType.Close && (
                        <Controller
                            control={control}
                            name="auditory"
                            render={({ field }) => (
                                <Select
                                    fullWidth
                                    disabled={isFormLocked}
                                    errorMessage={errors.auditory?.message}
                                    label={t('eventsPage.form.auditory')}
                                    options={eventAuditoryOptions}
                                    value={field.value}
                                    onChange={(nextAuditory) => {
                                        if (nextAuditory) {
                                            field.onChange(nextAuditory);
                                        }
                                    }}
                                />
                            )}
                        />
                    )}
                </div>

                <Controller
                    control={control}
                    name="format"
                    render={({ field }) => (
                        <Select
                            fullWidth
                            disabled={isFormLocked}
                            errorMessage={errors.format?.message}
                            label={t('eventsPage.form.eventFormat')}
                            options={eventFormatOptions}
                            value={field.value}
                            onChange={(nextFormat) => {
                                if (nextFormat) {
                                    field.onChange(nextFormat);
                                }
                            }}
                        />
                    )}
                />

                {eventFormat === EventFormat.Online && (
                    <TextField
                        fullWidth
                        disabled={isFormLocked}
                        errorMessage={errors.link?.message}
                        label={t('eventsPage.form.link')}
                        {...register('link')}
                    />
                )}

                {eventFormat === EventFormat.Offline && (
                    <section className={styles.adminEventFormPage__section}>
                        <h4 className={styles.adminEventFormPage__sectionTitle}>
                            {t('eventsPage.form.addressSection')}
                        </h4>

                        <Controller
                            control={control}
                            name="addressName"
                            render={({ field }) => (
                                <TextField
                                    fullWidth
                                    disabled={isFormLocked}
                                    errorMessage={errors.addressName?.message}
                                    label={t('eventsPage.form.address')}
                                    value={field.value}
                                    onBlur={() => {
                                        field.onBlur();
                                        void loadAddressSuggestion(field.value);
                                    }}
                                    onChange={(event) => field.onChange(event.target.value)}
                                />
                            )}
                        />

                        <div className={styles.adminEventFormPage__coordinatesRow}>
                            <TextField
                                fullWidth
                                readOnly
                                errorMessage={errors.longitude?.message}
                                label={t('eventsPage.form.longitude')}
                                {...register('longitude')}
                            />

                            <TextField
                                fullWidth
                                readOnly
                                errorMessage={errors.latitude?.message}
                                label={t('eventsPage.form.latitude')}
                                {...register('latitude')}
                            />
                        </div>
                    </section>
                )}

                <section className={styles.adminEventFormPage__switchSection}>
                    <Controller
                        control={control}
                        name="isRegistrationRequired"
                        render={({ field }) => (
                            <Switch
                                checked={field.value}
                                disabled={isFormLocked}
                                label={t('eventsPage.form.registrationRequired')}
                                onBlur={field.onBlur}
                                onChange={(event) => field.onChange(event.target.checked)}
                            />
                        )}
                    />

                    {isRegistrationRequired && (
                        <Controller
                            control={control}
                            name="registrationLastDate"
                            render={({ field, fieldState }) => (
                                <DatePicker
                                    calendarLabel={t('eventsPage.calendar')}
                                    clearLabel={t('eventsPage.clearDate')}
                                    errorMessage={fieldState.error?.message}
                                    className={styles.adminEventFormPage__registrationDate}
                                    iconSrc={CALENDAR_PLUS_ICON_SRC}
                                    label={t('eventsPage.form.registrationLastDate')}
                                    locale={datePickerLocale}
                                    placeholder={t('eventsPage.form.datePlaceholder')}
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                    )}
                </section>

                <section className={styles.adminEventFormPage__switchSection}>
                    <Controller
                        control={control}
                        name="isDigestNeeded"
                        render={({ field }) => (
                            <Switch
                                checked={field.value}
                                disabled={isFormLocked}
                                label={t('eventsPage.form.includeInDigest')}
                                onBlur={field.onBlur}
                                onChange={(event) => field.onChange(event.target.checked)}
                            />
                        )}
                    />

                    {isDigestNeeded && (
                        <Controller
                            control={control}
                            name="digestText"
                            render={({ field }) => (
                                <AdminEventRichTextField
                                    key={`${richTextFieldKeyPrefix}-digestText`}
                                    disabled={isFormLocked}
                                    errorMessage={errors.digestText?.message}
                                    id="admin-event-digest-text"
                                    label={t('eventsPage.form.digestText')}
                                    labels={richTextLabels}
                                    value={field.value}
                                    onBlur={field.onBlur}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                    )}
                </section>

                <Controller
                    control={control}
                    name="notificationText"
                    render={({ field }) => (
                        <AdminEventRichTextField
                            key={`${richTextFieldKeyPrefix}-notificationText`}
                            disabled={isFormLocked}
                            errorMessage={errors.notificationText?.message}
                            id="admin-event-notification"
                            label={t('eventsPage.form.notificationText')}
                            labels={richTextLabels}
                            value={field.value}
                            onBlur={field.onBlur}
                            onChange={field.onChange}
                        />
                    )}
                />

                <section className={styles.adminEventFormPage__filesSection}>
                    <h4 className={styles.adminEventFormPage__sectionTitle}>
                        {t('eventsPage.form.files')}
                    </h4>

                    <button
                        className={styles.adminEventFormPage__pictureField}
                        disabled={isFormLocked}
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <span
                            className={styles.adminEventFormPage__pictureIcon}
                            aria-hidden="true"
                        />

                        {pictureName ? (
                            <>
                                <span className={styles.adminEventFormPage__pictureName}>
                                    {pictureName}
                                </span>

                                <span
                                    aria-label={t('eventsPage.form.removePicture')}
                                    className={styles.adminEventFormPage__pictureRemove}
                                    role="button"
                                    tabIndex={0}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        handleRemovePicture();
                                    }}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                            event.preventDefault();
                                            event.stopPropagation();
                                            handleRemovePicture();
                                        }
                                    }}
                                />
                            </>
                        ) : (
                            <span className={styles.adminEventFormPage__picturePlaceholder}>
                                {t('eventsPage.form.uploadPicture')}
                            </span>
                        )}
                    </button>

                    <input
                        ref={fileInputRef}
                        hidden
                        accept="image/*"
                        disabled={isFormLocked}
                        type="file"
                        onChange={handlePictureChange}
                    />
                </section>

                <div className={styles.adminEventFormPage__actions}>
                    <Button disabled={isFormLocked} type="submit">
                        {t('eventsPage.form.save')}
                    </Button>

                    <Button
                        disabled={isFormLocked}
                        type="button"
                        variant="plain"
                        onClick={handleCancel}
                    >
                        {t('eventsPage.form.cancel')}
                    </Button>
                </div>
            </form>
        </section>
    );
}
