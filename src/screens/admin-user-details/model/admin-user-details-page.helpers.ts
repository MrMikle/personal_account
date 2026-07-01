import { type Contact, ContactType, Gender, type Profile } from '@/domain/profile';

import { isHttpLikeError } from '@/utils/errors';

type ContactRow = {
    label: string;
    value: string;
};

function getNumberedLabel(label: string, index: number) {
    return index === 0 ? label : `${label} ${index + 1}`;
}

export function getAdminUserContactRows(
    contacts: Contact[],
    labels: Record<ContactType, string>,
    fallback: string,
): ContactRow[] {
    const contactCountByType = new Map<ContactType, number>();

    return contacts.map((contact) => {
        const contactIndex = contactCountByType.get(contact.type) ?? 0;

        contactCountByType.set(contact.type, contactIndex + 1);

        return {
            label: getNumberedLabel(labels[contact.type], contactIndex),
            value: formatNullableValue(contact.value, fallback),
        };
    });
}

export function formatAdminUserFullName(profile: Profile, fallback: string) {
    const fullName = [profile.lastName, profile.firstName, profile.patronymic]
        .map((value) => value?.trim())
        .filter(Boolean)
        .join(' ');

    return fullName || fallback;
}

export function formatNullableValue(value: string | number | null | undefined, fallback: string) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }

    return String(value);
}

export function formatDate(value: string | null | undefined, fallback: string) {
    if (!value) {
        return fallback;
    }

    const [year, month, day] = value.split('-');

    if (!year || !month || !day) {
        return value;
    }

    return `${day}.${month}.${year}`;
}

export function getGenderTranslationKey(gender: Gender) {
    return `genderValues.${gender}` as const;
}

export function getSafeAdminUserDetailsErrorMessage({
    error,
    fallback,
    forbiddenFallback,
}: {
    error: unknown;
    fallback: string;
    forbiddenFallback: string;
}) {
    if (!isHttpLikeError(error)) {
        return fallback;
    }

    if (error.status === 403) {
        return forbiddenFallback;
    }

    return error.message || fallback;
}
