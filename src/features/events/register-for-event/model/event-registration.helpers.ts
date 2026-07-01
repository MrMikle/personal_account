export const EVENT_REGISTRATION_CLOSED_SERVER_MESSAGE =
    'Event does not requires registration or registration is finished';

const RUSSIAN_PHONE_MASK = '+7 (___) ___-__-__';

export function getServerErrorMessage(error: unknown): string | null {
    if (!(error instanceof Error)) {
        return null;
    }

    const message = error.message.trim();

    return message.length > 0 ? message : null;
}

export function isEventRegistrationFinished(registrationLastDate: string | null): boolean {
    if (!registrationLastDate) {
        return false;
    }

    const date = new Date(registrationLastDate);

    if (Number.isNaN(date.getTime())) {
        return false;
    }

    return date.getTime() < Date.now();
}

export function getRussianPhoneDigits(value: string): string {
    const digits = value.replace(/\D/g, '');

    if (digits.startsWith('7') || digits.startsWith('8')) {
        return digits.slice(1, 11);
    }

    return digits.slice(0, 10);
}

export function formatRussianPhoneDigits(digits: string): string {
    const phoneDigits = digits.replace(/\D/g, '').slice(0, 10);

    return `+7 (${phoneDigits[0] ?? '_'}${phoneDigits[1] ?? '_'}${
        phoneDigits[2] ?? '_'
    }) ${phoneDigits[3] ?? '_'}${phoneDigits[4] ?? '_'}${
        phoneDigits[5] ?? '_'
    }-${phoneDigits[6] ?? '_'}${phoneDigits[7] ?? '_'}-${
        phoneDigits[8] ?? '_'
    }${phoneDigits[9] ?? '_'}`;
}

export function hasRussianPhoneInputDigits(value: string): boolean {
    return getRussianPhoneDigits(value).length > 0;
}

export function getEmptyRussianPhoneMask(): string {
    return RUSSIAN_PHONE_MASK;
}
