import { useTranslations } from 'next-intl';

import { ProfileAvatarCard } from '@/ui/profile-avatar-card';
import { ProfileInfoCard } from '@/ui/profile-info-card';
import { ProfileInfoRow } from '@/ui/profile-info-row';

import { ContactType, type Profile } from '@/domain/profile';

import {
    formatDate,
    formatNullableValue,
    getContactRows,
    getGenderTranslationKey,
} from '../../model/profile-page.helpers';

import styles from './profile-summary-column.module.scss';

type ProfileSummaryColumnProps = {
    avatarSrc: string | null;
    profile: Profile;
    onAvatarFileSelect: (file: File) => void;
};

export function ProfileSummaryColumn({
    avatarSrc,
    profile,
    onAvatarFileSelect,
}: ProfileSummaryColumnProps) {
    const t = useTranslations('Profile');
    const fallback = t('noData');

    const contactRows = getContactRows(
        profile.contacts,
        {
            [ContactType.Phone]: t('phone'),
            [ContactType.Email]: t('contactEmail'),
            [ContactType.SocialMedia]: t('socialMedia'),
        },
        fallback,
    );

    return (
        <div className={styles.profileSummaryColumn}>
            <ProfileAvatarCard
                avatarSrc={avatarSrc}
                changeAvatarLabel={t('changeAvatar')}
                onFileSelect={onAvatarFileSelect}
            />

            <ProfileInfoCard title={t('personalData')}>
                <ProfileInfoRow
                    label={t('gender')}
                    value={t(getGenderTranslationKey(profile.gender))}
                />

                <ProfileInfoRow
                    label={t('birthDate')}
                    value={formatDate(profile.birthDate, fallback)}
                />

                <ProfileInfoRow
                    label={t('citizenship')}
                    value={formatNullableValue(profile.citizenship?.name, fallback)}
                />

                <ProfileInfoRow
                    label={t('email')}
                    value={formatNullableValue(profile.email, fallback)}
                />
            </ProfileInfoCard>

            <ProfileInfoCard title={t('contacts')}>
                {contactRows.map((contactRow, index) => (
                    <ProfileInfoRow
                        key={`${contactRow.label}-${contactRow.value}-${index}`}
                        label={contactRow.label}
                        value={contactRow.value}
                    />
                ))}

                <ProfileInfoRow
                    label={t('address')}
                    value={formatNullableValue(profile.address, fallback)}
                />
            </ProfileInfoCard>
        </div>
    );
}
