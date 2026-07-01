'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { type Employee, EmploymentType } from '@/domain/profile';

import { formatDate, formatNullableValue } from '../../model/profile-page.helpers';
import { ProfileFieldGrid } from '../../ui/profile-field-grid';

import styles from './profile-work-section.module.scss';

type EmployeeExperience = Employee['experience'][number];
type EmployeePost = Employee['posts'][number];

type ProfileWorkSectionProps = {
    employee: Employee;
};

function getNormalizedExperienceType(type: string | null) {
    return type?.toLowerCase() ?? null;
}

function getExperienceOrder(type: string | null) {
    const normalizedType = getNormalizedExperienceType(type);

    switch (normalizedType) {
        case 'total':
        case 'common':
        case 'general':
            return 0;

        case 'oncurrentplace':
        case 'current':
        case 'currentworkplace':
            return 1;

        case 'pedagogical':
        case 'teaching':
            return 2;

        default:
            return 10;
    }
}

function getExperienceLabel(
    type: string | null,
    t: ReturnType<typeof useTranslations>,
    fallback: string,
) {
    const normalizedType = getNormalizedExperienceType(type);

    if (!normalizedType) {
        return fallback;
    }

    switch (normalizedType) {
        case 'total':
        case 'common':
        case 'general':
            return t('totalExperience');

        case 'oncurrentplace':
        case 'current':
        case 'currentworkplace':
            return t('currentWorkExperience');

        case 'pedagogical':
        case 'teaching':
            return t('pedagogicalExperience');

        default:
            return type ?? fallback;
    }
}

function formatExperienceDuration(
    experience: EmployeeExperience,
    t: ReturnType<typeof useTranslations>,
) {
    return t('experienceDuration', {
        years: experience.years ?? 0,
        months: experience.months ?? 0,
    });
}

function getEmploymentTypeLabel(
    employmentType: EmploymentType | null,
    t: ReturnType<typeof useTranslations>,
    fallback: string,
) {
    switch (employmentType) {
        case EmploymentType.MainPlace:
            return t('employmentTypes.mainPlace');

        case EmploymentType.PartTime:
            return t('employmentTypes.partTime');

        case EmploymentType.InnerPartTime:
            return t('employmentTypes.innerPartTime');

        case EmploymentType.Freelance:
            return t('employmentTypes.freelance');

        default:
            return fallback;
    }
}

function getPostDepartments(post: EmployeePost, fallback: string) {
    const departments = post.departments.map((department) => department.name).filter(Boolean);

    return departments.length > 0 ? departments.join(', ') : fallback;
}

export function ProfileWorkSection({ employee }: ProfileWorkSectionProps) {
    const t = useTranslations('Profile');
    const fallback = t('noData');

    const [isExperienceCollapsed, setIsExperienceCollapsed] = useState(false);
    const [collapsedPostIds, setCollapsedPostIds] = useState<Set<string>>(() => new Set());

    const sortedExperience = [...employee.experience].sort(
        (firstExperience, secondExperience) =>
            getExperienceOrder(firstExperience.type) - getExperienceOrder(secondExperience.type),
    );

    const togglePost = (postId: string) => {
        setCollapsedPostIds((currentValue) => {
            const nextValue = new Set(currentValue);

            if (nextValue.has(postId)) {
                nextValue.delete(postId);
            } else {
                nextValue.add(postId);
            }

            return nextValue;
        });
    };

    return (
        <div className={styles.profileWorkSection}>
            {sortedExperience.length > 0 && (
                <section className={styles.profileWorkSection__group}>
                    <button
                        aria-expanded={!isExperienceCollapsed}
                        className={styles.profileWorkSection__header}
                        type="button"
                        onClick={() => setIsExperienceCollapsed((currentValue) => !currentValue)}
                    >
                        <span className={styles.profileWorkSection__title}>{t('experience')}</span>

                        <span
                            className={[
                                styles.profileWorkSection__chevron,
                                !isExperienceCollapsed
                                    ? styles['profileWorkSection__chevron--open']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            aria-hidden="true"
                        />
                    </button>

                    <div
                        className={[
                            styles.profileWorkSection__collapsible,
                            isExperienceCollapsed
                                ? styles['profileWorkSection__collapsible--collapsed']
                                : null,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        aria-hidden={isExperienceCollapsed}
                    >
                        <div className={styles.profileWorkSection__collapsibleInner}>
                            <ProfileFieldGrid
                                items={sortedExperience.map((experience) => ({
                                    label: getExperienceLabel(experience.type, t, fallback),
                                    value: formatExperienceDuration(experience, t),
                                }))}
                            />
                        </div>
                    </div>
                </section>
            )}

            {employee.posts.map((post) => {
                const isCollapsed = collapsedPostIds.has(post.id);

                return (
                    <section key={post.id} className={styles.profileWorkSection__post}>
                        <button
                            aria-expanded={!isCollapsed}
                            className={styles.profileWorkSection__header}
                            type="button"
                            onClick={() => togglePost(post.id)}
                        >
                            <span className={styles.profileWorkSection__title}>
                                {formatNullableValue(post.postName?.name, fallback)}
                            </span>

                            <span
                                className={[
                                    styles.profileWorkSection__chevron,
                                    !isCollapsed
                                        ? styles['profileWorkSection__chevron--open']
                                        : null,
                                ]
                                    .filter(Boolean)
                                    .join(' ')}
                                aria-hidden="true"
                            />
                        </button>

                        <div
                            className={[
                                styles.profileWorkSection__collapsible,
                                isCollapsed
                                    ? styles['profileWorkSection__collapsible--collapsed']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            aria-hidden={isCollapsed}
                        >
                            <div className={styles.profileWorkSection__collapsibleInner}>
                                <ProfileFieldGrid
                                    items={[
                                        {
                                            label: t('employmentType'),
                                            value: getEmploymentTypeLabel(
                                                post.employmentType,
                                                t,
                                                fallback,
                                            ),
                                        },
                                        {
                                            label: t('rate'),
                                            value: formatNullableValue(post.rate, fallback),
                                        },
                                        {
                                            label: t('workplace'),
                                            value: getPostDepartments(post, fallback),
                                            isWide: true,
                                        },
                                        {
                                            label: t('postType'),
                                            value: formatNullableValue(
                                                post.postType?.name,
                                                fallback,
                                            ),
                                            isWide: true,
                                        },
                                        {
                                            label: t('dateStart'),
                                            value: formatDate(post.dateStart, fallback),
                                        },
                                        {
                                            label: t('dateEnd'),
                                            value: formatDate(post.dateEnd, fallback),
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
