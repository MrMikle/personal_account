import type { Contact, Profile } from '@/domain/profile';
import { ContactType, Gender } from '@/domain/profile';

import type { ProfileTab } from './profile-page.types';

type ContactRow = {
    label: string;
    value: string;
};

function getNumberedLabel(label: string, index: number) {
    return index === 0 ? label : `${label} ${index + 1}`;
}

export function getContactRows(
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

export function getInitialProfileTab(options: {
    hasEducation: boolean;
    hasWork: boolean;
}): ProfileTab | null {
    if (options.hasEducation) {
        return 'education';
    }

    if (options.hasWork) {
        return 'work';
    }

    return null;
}

export function formatProfileFullName(profile: Profile): string {
    return [profile.lastName, profile.firstName, profile.patronymic].filter(Boolean).join(' ');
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
