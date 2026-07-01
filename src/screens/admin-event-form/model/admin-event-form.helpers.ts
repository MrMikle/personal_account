import type { SaveAdminEventValues } from '@/features/admin/admin-events/save-event';

import type { Event } from '@/domain/event';
import { EventAuditory, EventFormat, EventType } from '@/domain/event';

import type { AdminEventFormValues } from './admin-event-form.types';

function padDatePart(value: number) {
    return value.toString().padStart(2, '0');
}

export function formatDatePickerValueFromIso(value: string | null, withTime: boolean) {
    if (!value) {
        return '';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return '';
    }

    const dateValue = [
        date.getFullYear(),
        padDatePart(date.getMonth() + 1),
        padDatePart(date.getDate()),
    ].join('-');

    if (!withTime) {
        return dateValue;
    }

    return `${dateValue}T${padDatePart(date.getHours())}:${padDatePart(date.getMinutes())}`;
}

export function createDateFromPickerValue(value: string) {
    const [datePart, timePart = '00:00'] = value.split('T');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hours, minutes] = timePart.split(':').map(Number);

    if (!year || !month || !day) {
        return null;
    }

    const date = new Date(year, month - 1, day, hours || 0, minutes || 0, 0, 0);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    return date;
}

export function formatPickerValueToIso(value: string) {
    return createDateFromPickerValue(value)?.toISOString() ?? '';
}

export function getDefaultAdminEventFormValues(event?: Event | null): AdminEventFormValues {
    return {
        title: event?.title ?? '',
        description: event?.description ?? '',
        digestText: event?.digestText ?? '',
        notificationText: event?.notificationText ?? '',
        pictureFile: null,
        pictureId: event?.picture?.id ?? null,
        isPictureRemoved: false,
        isTimeFromNeeded: event?.isTimeFromNeeded ?? false,
        dateTimeFrom: formatDatePickerValueFromIso(
            event?.dateTimeFrom ?? null,
            event?.isTimeFromNeeded ?? true,
        ),
        isTimeToNeeded: event?.isTimeToNeeded ?? false,
        dateTimeTo: formatDatePickerValueFromIso(
            event?.dateTimeTo ?? null,
            event?.isTimeToNeeded ?? false,
        ),
        link: event?.link ?? '',
        addressName: event?.addressName ?? '',
        latitude:
            event?.latitude === null || event?.latitude === undefined ? '' : String(event.latitude),
        longitude:
            event?.longitude === null || event?.longitude === undefined
                ? ''
                : String(event.longitude),
        isRegistrationRequired: event?.isRegistrationRequired ?? false,
        registrationLastDate: formatDatePickerValueFromIso(
            event?.registrationLastDate ?? null,
            false,
        ),
        isDigestNeeded: event?.isDigestNeeded ?? false,
        type: event?.type ?? EventType.Open,
        format: event?.format ?? EventFormat.Offline,
        auditory: event?.auditory ?? EventAuditory.All,
    };
}

function toNullableTrimmedString(value: string) {
    const trimmedValue = value.trim();

    return trimmedValue || null;
}

function toNullableNumber(value: string) {
    const normalizedValue = value.replace(',', '.').trim();

    if (!normalizedValue) {
        return null;
    }

    const numberValue = Number(normalizedValue);

    return Number.isFinite(numberValue) ? numberValue : null;
}

export function mapAdminEventFormValuesToSaveValues(
    values: AdminEventFormValues,
): SaveAdminEventValues {
    const isOpenEvent = values.type === EventType.Open;
    const isOnlineEvent = values.format === EventFormat.Online;
    const isOfflineEvent = values.format === EventFormat.Offline;

    return {
        title: values.title.trim(),
        description: values.description.trim(),
        digestText: values.isDigestNeeded ? values.digestText.trim() : null,
        notificationText: toNullableTrimmedString(values.notificationText),
        pictureFile: values.pictureFile,
        pictureId: values.isPictureRemoved ? null : values.pictureId,
        isTimeFromNeeded: values.isTimeFromNeeded,
        dateTimeFrom: formatPickerValueToIso(values.dateTimeFrom),
        isTimeToNeeded: values.isTimeToNeeded,
        dateTimeTo: formatPickerValueToIso(values.dateTimeTo),
        link: isOnlineEvent ? toNullableTrimmedString(values.link) : null,
        addressName: isOfflineEvent ? toNullableTrimmedString(values.addressName) : null,
        latitude: isOfflineEvent ? toNullableNumber(values.latitude) : null,
        longitude: isOfflineEvent ? toNullableNumber(values.longitude) : null,
        isRegistrationRequired: values.isRegistrationRequired,
        registrationLastDate: values.isRegistrationRequired
            ? formatPickerValueToIso(values.registrationLastDate)
            : null,
        isDigestNeeded: values.isDigestNeeded,
        type: values.type,
        format: values.format,
        auditory: isOpenEvent ? EventAuditory.All : values.auditory,
    };
}
