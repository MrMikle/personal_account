'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { Button } from '@/ui/button';
import { Select, type SelectOption } from '@/ui/select';

import {
    type Certificate,
    CertificateReceiveType,
    CertificateStaffType,
    CertificateType,
    CertificateUserType,
} from '@/domain/certificate';

import {
    CERTIFICATE_RECEIVE_TYPE_OPTIONS,
    CERTIFICATE_STAFF_TYPE_OPTIONS,
    CERTIFICATE_TYPE_OPTIONS,
    isCertificateOrderBlocked,
    isDuplicateCertificateInProcessError,
} from './order-certificate.helpers';

import styles from './order-certificate-form.module.scss';

type OrderCertificateFormProps = {
    certificates: Certificate[];
    ownerId: string;
    userType: CertificateUserType;
    onSuccess: () => Promise<void> | void;
};

type CertificateKind = CertificateType | CertificateStaffType;

export function OrderCertificateForm({
    certificates,
    ownerId,
    userType,
    onSuccess,
}: OrderCertificateFormProps) {
    const { certificateRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Certificates');

    const [certificateKind, setCertificateKind] = useState<CertificateKind | ''>('');
    const [receiveType, setReceiveType] = useState<CertificateReceiveType | ''>('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isStudent = userType === CertificateUserType.Student;
    const isSubmitDisabled = !certificateKind || !receiveType || isSubmitting;

    const certificateKindOptions: SelectOption<CertificateKind>[] = isStudent
        ? CERTIFICATE_TYPE_OPTIONS.map((type) => ({
              label: t(`certificateTypes.${type}`),
              value: type,
          }))
        : CERTIFICATE_STAFF_TYPE_OPTIONS.map((staffType) => ({
              label: t(`certificateStaffTypes.${staffType}`),
              value: staffType,
          }));

    const receiveTypeOptions: SelectOption<CertificateReceiveType>[] =
        CERTIFICATE_RECEIVE_TYPE_OPTIONS.map((type) => ({
            label: t(`receiveTypes.${type}`),
            value: type,
        }));

    async function handleSubmit() {
        if (!certificateKind || !receiveType) {
            return;
        }

        const certificateType = isStudent ? (certificateKind as CertificateType) : null;
        const staffType = isStudent ? null : (certificateKind as CertificateStaffType);

        if (
            isCertificateOrderBlocked({
                certificates,
                certificateType,
                receiveType,
                staffType,
                userType,
            })
        ) {
            showToast({
                type: 'info',
                message: t('alreadyInProgress'),
            });

            return;
        }

        try {
            setIsSubmitting(true);

            await certificateRepository.create({
                type: certificateType,
                staffType,
                userType,
                educationEntryId: userType === CertificateUserType.Student ? ownerId : null,
                employeePostId: userType === CertificateUserType.Employee ? ownerId : null,
                receiveType,
            });

            setCertificateKind('');
            setReceiveType('');

            await onSuccess();

            showToast({
                type: 'success',
                message: t('orderSuccess'),
            });
        } catch (error) {
            if (isDuplicateCertificateInProcessError(error)) {
                await onSuccess();

                showToast({
                    type: 'info',
                    message: t('alreadyInProgress'),
                });

                return;
            }

            showToast({
                type: 'error',
                message: t('orderError'),
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className={styles.orderCertificateForm}>
            <h3 className={styles.orderCertificateForm__title}>{t('orderFormTitle')}</h3>

            <div className={styles.orderCertificateForm__row}>
                <Select
                    fullWidth
                    disabled={isSubmitting}
                    label={t('certificateType')}
                    options={certificateKindOptions}
                    placeholder={t('choose')}
                    value={certificateKind}
                    onChange={setCertificateKind}
                />

                <Select
                    fullWidth
                    disabled={isSubmitting}
                    label={t('receiveType')}
                    options={receiveTypeOptions}
                    placeholder={t('choose')}
                    value={receiveType}
                    onChange={setReceiveType}
                />

                <Button
                    className={styles.orderCertificateForm__submitButton}
                    disabled={isSubmitDisabled}
                    type="button"
                    onClick={handleSubmit}
                >
                    {t('orderButton')}
                </Button>
            </div>
        </section>
    );
}
