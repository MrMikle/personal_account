'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import type { Student } from '@/domain/profile';

import { formatNullableValue } from '../../model/profile-page.helpers';
import { ProfileFieldGrid } from '../../ui/profile-field-grid';

import styles from './profile-education-section.module.scss';

type EducationEntry = Student['educationEntries'][number];

type ProfileEducationSectionProps = {
    student: Student;
};

function getEducationEntryTitle(entry: EducationEntry, fallback: string) {
    return formatNullableValue(entry.educationLevel?.name, fallback);
}

function getEducationEntryStatus(entry: EducationEntry, fallback: string) {
    return formatNullableValue(entry.educationStatus?.name, fallback);
}

export function ProfileEducationSection({ student }: ProfileEducationSectionProps) {
    const t = useTranslations('Profile');
    const fallback = t('noData');

    const [collapsedEntryIds, setCollapsedEntryIds] = useState<Set<string>>(() => new Set());

    const toggleEntry = (entryId: string) => {
        setCollapsedEntryIds((currentValue) => {
            const nextValue = new Set(currentValue);

            if (nextValue.has(entryId)) {
                nextValue.delete(entryId);
            } else {
                nextValue.add(entryId);
            }

            return nextValue;
        });
    };

    return (
        <div className={styles.profileEducationSection}>
            {student.educationEntries.map((entry) => {
                const isCollapsed = collapsedEntryIds.has(entry.id);

                return (
                    <section key={entry.id} className={styles.profileEducationSection__entry}>
                        <button
                            aria-expanded={!isCollapsed}
                            className={styles.profileEducationSection__header}
                            type="button"
                            onClick={() => toggleEntry(entry.id)}
                        >
                            <span className={styles.profileEducationSection__title}>
                                {getEducationEntryTitle(entry, fallback)}
                            </span>

                            <span className={styles.profileEducationSection__status}>
                                {getEducationEntryStatus(entry, fallback)}
                            </span>

                            <span
                                className={[
                                    styles.profileEducationSection__chevron,
                                    !isCollapsed
                                        ? styles['profileEducationSection__chevron--open']
                                        : null,
                                ]
                                    .filter(Boolean)
                                    .join(' ')}
                                aria-hidden="true"
                            />
                        </button>

                        <div
                            className={[
                                styles.profileEducationSection__collapsible,
                                isCollapsed
                                    ? styles['profileEducationSection__collapsible--collapsed']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            aria-hidden={isCollapsed}
                        >
                            <div className={styles.profileEducationSection__collapsibleInner}>
                                <ProfileFieldGrid
                                    items={[
                                        {
                                            label: t('educationYears'),
                                            value: formatNullableValue(
                                                entry.educationYears?.name,
                                                fallback,
                                            ),
                                        },
                                        {
                                            label: t('creditBookNumber'),
                                            value: formatNullableValue(
                                                entry.creditBookNumber,
                                                fallback,
                                            ),
                                        },
                                        {
                                            label: t('educationForm'),
                                            value: formatNullableValue(
                                                entry.educationForm?.name,
                                                fallback,
                                            ),
                                        },
                                        {
                                            label: t('educationBase'),
                                            value: formatNullableValue(
                                                entry.educationBase?.name,
                                                fallback,
                                            ),
                                        },
                                        {
                                            label: t('faculty'),
                                            value: formatNullableValue(
                                                entry.faculty?.name,
                                                fallback,
                                            ),
                                            isWide: true,
                                        },
                                        {
                                            label: t('educationDirection'),
                                            value: formatNullableValue(
                                                entry.educationDirection?.name,
                                                fallback,
                                            ),
                                            isWide: true,
                                        },
                                        {
                                            label: t('educationProfile'),
                                            value: formatNullableValue(
                                                entry.educationProfile?.name,
                                                fallback,
                                            ),
                                            isWide: true,
                                        },
                                        {
                                            label: t('course'),
                                            value: formatNullableValue(entry.course, fallback),
                                        },
                                        {
                                            label: t('group'),
                                            value: formatNullableValue(entry.group?.name, fallback),
                                        },
                                    ]}
                                />
                            </div>
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
