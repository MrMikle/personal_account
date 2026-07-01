import { useTranslations } from 'next-intl';

import { ProfileAvatarCard } from '@/ui/profile-avatar-card';
import { ProfileInfoCard } from '@/ui/profile-info-card';
import { ProfileInfoRow } from '@/ui/profile-info-row';

import { ContactType, type Profile } from '@/domain/profile';

import {
    formatDate,
    formatNullableValue,
    getAdminUserContactRows,
    getGenderTranslationKey,
} from '../../model/admin-user-details-page.helpers';

import styles from './admin-user-details-content.module.scss';

type AdminUserDetailsContentProps = {
    avatarSrc: string | null;
    profile: Profile;
    onAvatarFileSelect: (file: File) => void;
};

export function AdminUserDetailsContent({
    avatarSrc,
    profile,
    onAvatarFileSelect,
}: AdminUserDetailsContentProps) {
    const t = useTranslations('Admin');
    const profileT = useTranslations('Profile');
    const fallback = profileT('noData');

    const contactRows = getAdminUserContactRows(
        profile.contacts,
        {
            [ContactType.Phone]: profileT('phone'),
            [ContactType.Email]: profileT('contactEmail'),
            [ContactType.SocialMedia]: profileT('socialMedia'),
        },
        fallback,
    );

    return (
        <div className={styles.adminUserDetailsContent}>
            <div className={styles.adminUserDetailsContent__avatar}>
                <ProfileAvatarCard
                    avatarSrc={avatarSrc}
                    changeAvatarLabel={profileT('changeAvatar')}
                    onFileSelect={onAvatarFileSelect}
                />
            </div>

            <div className={styles.adminUserDetailsContent__main}>
                <ProfileInfoCard title={t('userDetailsPage.physicalPersonData')}>
                    <ProfileInfoRow
                        label={profileT('gender')}
                        value={profileT(getGenderTranslationKey(profile.gender))}
                    />

                    <ProfileInfoRow
                        label={profileT('birthDate')}
                        value={formatDate(profile.birthDate, fallback)}
                    />

                    <ProfileInfoRow
                        label={profileT('email')}
                        value={formatNullableValue(profile.email, fallback)}
                    />
                </ProfileInfoCard>

                <ProfileInfoCard title={profileT('contacts')}>
                    {contactRows.map((contactRow, index) => (
                        <ProfileInfoRow
                            key={`${contactRow.label}-${contactRow.value}-${index}`}
                            label={contactRow.label}
                            value={contactRow.value}
                        />
                    ))}

                    <ProfileInfoRow
                        label={profileT('address')}
                        value={formatNullableValue(profile.address, fallback)}
                    />
                </ProfileInfoCard>
            </div>
        </div>
    );
}
