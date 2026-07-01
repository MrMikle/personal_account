'use client';

import { useTranslations } from 'next-intl';

import { Select, type SelectOption } from '@/ui/select';

import type { CertificateUserType } from '@/domain/certificate';

import styles from './certificate-user-type-switcher.module.scss';

type CertificateUserTypeSwitcherProps = {
    activeUserType: CertificateUserType;
    userTypes: CertificateUserType[];
    onChange: (userType: CertificateUserType) => void;
};

export function CertificateUserTypeSwitcher({
    activeUserType,
    userTypes,
    onChange,
}: CertificateUserTypeSwitcherProps) {
    const t = useTranslations('Certificates');

    const userTypeOptions: SelectOption<CertificateUserType>[] = userTypes.map((userType) => ({
        label: t(`userTypes.${userType}`),
        value: userType,
    }));

    return (
        <aside className={styles.certificateUserTypeSwitcher}>
            <div className={styles.certificateUserTypeSwitcher__desktopList}>
                {userTypes.map((userType) => (
                    <button
                        key={userType}
                        className={[
                            styles.certificateUserTypeSwitcher__button,
                            activeUserType === userType
                                ? styles['certificateUserTypeSwitcher__button--active']
                                : null,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        type="button"
                        onClick={() => onChange(userType)}
                    >
                        {t(`userTypes.${userType}`)}
                    </button>
                ))}
            </div>

            <div className={styles.certificateUserTypeSwitcher__mobileSelect}>
                <Select
                    fullWidth
                    label={t('userTypeSelectLabel')}
                    options={userTypeOptions}
                    value={activeUserType}
                    onChange={(nextUserType) => {
                        if (nextUserType) {
                            onChange(nextUserType);
                        }
                    }}
                />
            </div>
        </aside>
    );
}
