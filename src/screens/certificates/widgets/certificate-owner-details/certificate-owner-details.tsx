import { useTranslations } from 'next-intl';

import { CertificateUserType } from '@/domain/certificate';

import {
    formatNullableText,
    getEmployeePostDepartments,
} from '../../model/certificates-page.helpers';
import type { CertificateOwner } from '../../model/certificates-page.types';

import styles from './certificate-owner-details.module.scss';

type CertificateOwnerDetailsProps = {
    owner: CertificateOwner;
};

export function CertificateOwnerDetails({ owner }: CertificateOwnerDetailsProps) {
    const t = useTranslations('Certificates');

    if (owner.type === CertificateUserType.Student) {
        return (
            <div className={styles.certificateOwnerDetails}>
                <div className={styles.certificateOwnerDetails__row}>
                    <div className={styles.certificateOwnerDetails__field}>
                        <p className={styles.certificateOwnerDetails__label}>
                            {t('educationLevel')}
                        </p>
                        <p className={styles.certificateOwnerDetails__value}>
                            {formatNullableText(owner.data.educationLevel.name)}
                        </p>
                    </div>

                    <div className={styles.certificateOwnerDetails__field}>
                        <p className={styles.certificateOwnerDetails__label}>
                            {t('educationStatus')}
                        </p>
                        <p className={styles.certificateOwnerDetails__value}>
                            {formatNullableText(owner.data.educationStatus.name)}
                        </p>
                    </div>
                </div>

                <div className={styles.certificateOwnerDetails__row}>
                    <div className={styles.certificateOwnerDetails__field}>
                        <p className={styles.certificateOwnerDetails__label}>{t('faculty')}</p>
                        <p className={styles.certificateOwnerDetails__value}>
                            {formatNullableText(owner.data.faculty.name)}
                        </p>
                    </div>
                </div>

                <div className={styles.certificateOwnerDetails__row}>
                    <div className={styles.certificateOwnerDetails__field}>
                        <p className={styles.certificateOwnerDetails__label}>
                            {t('educationDirection')}
                        </p>
                        <p className={styles.certificateOwnerDetails__value}>
                            {formatNullableText(owner.data.educationDirection.name)}
                        </p>
                    </div>

                    <div className={styles.certificateOwnerDetails__field}>
                        <p className={styles.certificateOwnerDetails__label}>{t('group')}</p>
                        <p className={styles.certificateOwnerDetails__value}>
                            {formatNullableText(owner.data.group.name)}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.certificateOwnerDetails}>
            <div className={styles.certificateOwnerDetails__row}>
                <div className={styles.certificateOwnerDetails__field}>
                    <p className={styles.certificateOwnerDetails__label}>{t('post')}</p>
                    <p className={styles.certificateOwnerDetails__value}>
                        {formatNullableText(owner.data.postName.name)}
                    </p>
                </div>

                <div className={styles.certificateOwnerDetails__field}>
                    <p className={styles.certificateOwnerDetails__label}>{t('rate')}</p>
                    <p className={styles.certificateOwnerDetails__value}>
                        {formatNullableText(owner.data.rate)}
                    </p>
                </div>
            </div>

            <div className={styles.certificateOwnerDetails__row}>
                <div className={styles.certificateOwnerDetails__field}>
                    <p className={styles.certificateOwnerDetails__label}>{t('workplace')}</p>
                    <p className={styles.certificateOwnerDetails__value}>
                        {getEmployeePostDepartments(owner.data)}
                    </p>
                </div>
            </div>

            <div className={styles.certificateOwnerDetails__row}>
                <div className={styles.certificateOwnerDetails__field}>
                    <p className={styles.certificateOwnerDetails__label}>{t('postType')}</p>
                    <p className={styles.certificateOwnerDetails__value}>
                        {formatNullableText(owner.data.postType.name)}
                    </p>
                </div>

                <div className={styles.certificateOwnerDetails__field}>
                    <p className={styles.certificateOwnerDetails__label}>{t('employmentType')}</p>
                    <p className={styles.certificateOwnerDetails__value}>
                        {t(`employmentTypes.${owner.data.employmentType}`)}
                    </p>
                </div>
            </div>
        </div>
    );
}
