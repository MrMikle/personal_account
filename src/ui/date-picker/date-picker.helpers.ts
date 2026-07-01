import { format, isValid, parse } from 'date-fns';

import type { DatePickerMode } from './date-picker.types';

const DATE_VALUE_FORMAT = 'yyyy-MM-dd';
const DATE_TIME_VALUE_FORMAT = "yyyy-MM-dd'T'HH:mm";

const DATE_DISPLAY_FORMAT = 'dd.MM.yy';
const DATE_TIME_DISPLAY_FORMAT = 'dd.MM.yy HH:mm';

export type DatePickerTimeParts = {
    hours: number;
    minutes: number;
};

export function parseDatePickerValue(value: string): Date | undefined {
    if (!value) {
        return undefined;
    }

    const parsedDateTime = parse(value, DATE_TIME_VALUE_FORMAT, new Date());

    if (isValid(parsedDateTime)) {
        return parsedDateTime;
    }

    const parsedDate = parse(value, DATE_VALUE_FORMAT, new Date());

    if (!isValid(parsedDate)) {
        return undefined;
    }

    return parsedDate;
}

export function getDatePickerTimeParts(value: string): DatePickerTimeParts | undefined {
    const parsedDate = parseDatePickerValue(value);

    if (!parsedDate) {
        return undefined;
    }

    return {
        hours: parsedDate.getHours(),
        minutes: parsedDate.getMinutes(),
    };
}

export function formatDatePickerValue(
    date: Date,
    mode: DatePickerMode = 'date',
    timeParts?: DatePickerTimeParts,
): string {
    if (mode === 'dateTime') {
        const dateWithTime = new Date(date);

        dateWithTime.setHours(
            timeParts?.hours ?? date.getHours(),
            timeParts?.minutes ?? date.getMinutes(),
            0,
            0,
        );

        return format(dateWithTime, DATE_TIME_VALUE_FORMAT);
    }

    return format(date, DATE_VALUE_FORMAT);
}

export function formatDatePickerDisplayValue(value: string, mode: DatePickerMode = 'date'): string {
    const parsedDate = parseDatePickerValue(value);

    if (!parsedDate) {
        return '';
    }

    return format(parsedDate, mode === 'dateTime' ? DATE_TIME_DISPLAY_FORMAT : DATE_DISPLAY_FORMAT);
}
