'use client';

import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { canDownloadCertificateFiles, type Certificate } from '@/domain/certificate';

import styles from './download-certificate-files.module.scss';

type DownloadCertificateFilesProps = {
    certificate: Certificate;
};

export function DownloadCertificateFiles({ certificate }: DownloadCertificateFilesProps) {
    const { fileRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Certificates');

    const canDownload = canDownloadCertificateFiles(certificate);

    async function handleDownload(fileId: string, fileName: string) {
        try {
            const blob = await fileRepository.download(fileId);
            const objectUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');

            link.href = objectUrl;
            link.download = fileName;
            link.click();

            URL.revokeObjectURL(objectUrl);
        } catch {
            showToast({
                type: 'error',
                message: t('downloadError'),
            });
        }
    }

    if (!canDownload) {
        return null;
    }

    const certificateFile = certificate.certificateFile;
    const signatureFile = certificate.signatureFile;

    if (!certificateFile || !signatureFile) {
        return null;
    }

    return (
        <div className={styles.downloadCertificateFiles}>
            <button
                className={[
                    styles.downloadCertificateFiles__button,
                    styles['downloadCertificateFiles__button--signature'],
                ].join(' ')}
                type="button"
                onClick={() => handleDownload(signatureFile.id, signatureFile.name ?? 'signature')}
            >
                <span className={styles.downloadCertificateFiles__icon} aria-hidden="true" />
                {t('signature')}
            </button>

            <button
                className={[
                    styles.downloadCertificateFiles__button,
                    styles['downloadCertificateFiles__button--certificate'],
                ].join(' ')}
                type="button"
                onClick={() =>
                    handleDownload(certificateFile.id, certificateFile.name ?? 'certificate')
                }
            >
                <span className={styles.downloadCertificateFiles__icon} aria-hidden="true" />
                {t('certificateFile')}
            </button>
        </div>
    );
}
