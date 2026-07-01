import { CertificateReceiveType, CertificateStatus } from '../enums';
import type { Certificate } from '../model';

export function canDownloadCertificateFiles(
    certificate: Pick<Certificate, 'certificateFile' | 'receiveType' | 'signatureFile' | 'status'>,
): boolean {
    return (
        certificate.status === CertificateStatus.Finished &&
        certificate.receiveType === CertificateReceiveType.Electronic &&
        certificate.certificateFile !== null &&
        certificate.signatureFile !== null
    );
}
