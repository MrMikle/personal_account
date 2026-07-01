import { z } from 'zod';

import { EventAuditory, EventFormat, EventType } from '@/domain/event';

import { createDateFromPickerValue } from './admin-event-form.helpers';

type AdminEventFormSchemaMessages = {
    addressRequired: string;
    auditoryRequired: string;
    dateEndAfterStart: string;
    dateFromRequired: string;
    dateToRequired: string;
    digestTextRequired: string;
    eventTypeRequired: string;
    formatRequired: string;
    latitudeRequired: string;
    linkRequired: string;
    longitudeRequired: string;
    registrationLastDateRequired: string;
    titleRequired: string;
};

function isEventType(value: unknown): value is EventType {
    return Object.values(EventType).includes(value as EventType);
}

function isEventFormat(value: unknown): value is EventFormat {
    return Object.values(EventFormat).includes(value as EventFormat);
}

function isEventAuditory(value: unknown): value is EventAuditory {
    return Object.values(EventAuditory).includes(value as EventAuditory);
}

function isFilled(value: string) {
    return value.trim().length > 0;
}

function isNumberString(value: string) {
    const normalizedValue = value.replace(',', '.').trim();

    return normalizedValue.length > 0 && Number.isFinite(Number(normalizedValue));
}

export function createAdminEventFormSchema(messages: AdminEventFormSchemaMessages) {
    return z
        .object({
            title: z.string().trim().min(1, {
                message: messages.titleRequired,
            }),
            description: z.string(),
            digestText: z.string(),
            notificationText: z.string(),
            pictureFile: z.custom<File>().nullable(),
            pictureId: z.string().nullable(),
            isPictureRemoved: z.boolean(),
            isTimeFromNeeded: z.boolean(),
            dateTimeFrom: z.string().trim().min(1, {
                message: messages.dateFromRequired,
            }),
            isTimeToNeeded: z.boolean(),
            dateTimeTo: z.string().trim().min(1, {
                message: messages.dateToRequired,
            }),
            link: z.string(),
            addressName: z.string(),
            latitude: z.string(),
            longitude: z.string(),
            isRegistrationRequired: z.boolean(),
            registrationLastDate: z.string(),
            isDigestNeeded: z.boolean(),
            type: z.custom<EventType>(isEventType, {
                message: messages.eventTypeRequired,
            }),
            format: z.custom<EventFormat>(isEventFormat, {
                message: messages.formatRequired,
            }),
            auditory: z.custom<EventAuditory>(isEventAuditory, {
                message: messages.auditoryRequired,
            }),
        })
        .superRefine((values, context) => {
            const dateFrom = createDateFromPickerValue(values.dateTimeFrom);
            const dateTo = createDateFromPickerValue(values.dateTimeTo);

            if (dateFrom && dateTo && dateTo <= dateFrom) {
                context.addIssue({
                    code: 'custom',
                    message: messages.dateEndAfterStart,
                    path: ['dateTimeTo'],
                });
            }

            if (values.format === EventFormat.Online && !isFilled(values.link)) {
                context.addIssue({
                    code: 'custom',
                    message: messages.linkRequired,
                    path: ['link'],
                });
            }

            if (values.format === EventFormat.Offline) {
                if (!isFilled(values.addressName)) {
                    context.addIssue({
                        code: 'custom',
                        message: messages.addressRequired,
                        path: ['addressName'],
                    });
                }

                if (!isNumberString(values.longitude)) {
                    context.addIssue({
                        code: 'custom',
                        message: messages.longitudeRequired,
                        path: ['longitude'],
                    });
                }

                if (!isNumberString(values.latitude)) {
                    context.addIssue({
                        code: 'custom',
                        message: messages.latitudeRequired,
                        path: ['latitude'],
                    });
                }
            }

            if (values.isRegistrationRequired && !isFilled(values.registrationLastDate)) {
                context.addIssue({
                    code: 'custom',
                    message: messages.registrationLastDateRequired,
                    path: ['registrationLastDate'],
                });
            }

            if (values.isDigestNeeded && !isFilled(values.digestText)) {
                context.addIssue({
                    code: 'custom',
                    message: messages.digestTextRequired,
                    path: ['digestText'],
                });
            }
        });
}
