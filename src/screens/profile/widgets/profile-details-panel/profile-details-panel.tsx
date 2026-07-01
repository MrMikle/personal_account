import { useTranslations } from 'next-intl';

import type { Employee, Student } from '@/domain/profile';

import type { ProfileTab } from '../../model/profile-page.types';
import { ProfileTabs } from '../../ui/profile-tabs';
import { ProfileEducationSection } from '../profile-education-section';
import { ProfileWorkSection } from '../profile-work-section';

import styles from './profile-details-panel.module.scss';

type ProfileDetailsPanelProps = {
    activeTab: ProfileTab | null;
    employee: Employee | null;
    student: Student | null;
    onTabChange: (tab: ProfileTab) => void;
};

export function ProfileDetailsPanel({
    activeTab,
    employee,
    student,
    onTabChange,
}: ProfileDetailsPanelProps) {
    const t = useTranslations('Profile');

    const hasEducation = Boolean(student?.educationEntries.length);
    const hasWork = Boolean(employee?.experience.length || employee?.posts.length);

    return (
        <section className={styles.profileDetailsPanel}>
            <ProfileTabs
                activeTab={activeTab}
                items={[
                    {
                        value: 'education',
                        label: t('education'),
                        disabled: !hasEducation,
                    },
                    {
                        value: 'work',
                        label: t('work'),
                        disabled: !hasWork,
                    },
                ]}
                onChange={onTabChange}
            />

            <div className={styles.profileDetailsPanel__content}>
                {activeTab === 'education' && student && (
                    <ProfileEducationSection student={student} />
                )}

                {activeTab === 'work' && employee && <ProfileWorkSection employee={employee} />}

                {!activeTab && (
                    <p className={styles.profileDetailsPanel__placeholder}>{t('noData')}</p>
                )}
            </div>
        </section>
    );
}
