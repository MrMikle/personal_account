import {
    type Certificate,
    CertificateReceiveType,
    CertificateStaffType,
    CertificateStatus,
    CertificateType,
    CertificateUserType,
} from '@/domain/certificate';

export const CERTIFICATE_TYPE_OPTIONS = [
    CertificateType.ForPlaceWhereNeeded,
    CertificateType.PensionForKazakhstan,
];

export const CERTIFICATE_STAFF_TYPE_OPTIONS = [
    CertificateStaffType.ForPlaceOfWork,
    CertificateStaffType.ForExperience,
    CertificateStaffType.ForVisa,
    CertificateStaffType.ForWorkBookCopy,
];

export const CERTIFICATE_RECEIVE_TYPE_OPTIONS = [
    CertificateReceiveType.Electronic,
    CertificateReceiveType.Paper,
];

const DUPLICATE_CERTIFICATE_IN_PROCESS_MESSAGE = 'Certificate with same type in process';

function isBlockingCertificate(certificate: Certificate) {
    return (
        certificate.status === CertificateStatus.Created ||
        certificate.status === CertificateStatus.InProcess
    );
}

export function isDuplicateCertificateInProcessError(error: unknown) {
    return (
        error instanceof Error && error.message.includes(DUPLICATE_CERTIFICATE_IN_PROCESS_MESSAGE)
    );
}

export function isCertificateOrderBlocked({
    certificates,
    certificateType,
    receiveType,
    staffType,
    userType,
}: {
    certificates: Certificate[];
    certificateType: CertificateType | null;
    receiveType: CertificateReceiveType;
    staffType: CertificateStaffType | null;
    userType: CertificateUserType;
}) {
    return certificates.some((certificate) => {
        if (!isBlockingCertificate(certificate)) {
            return false;
        }

        if (certificate.receiveType !== receiveType) {
            return false;
        }

        if (userType === CertificateUserType.Employee) {
            return certificate.staffType === staffType;
        }

        return certificate.type === certificateType;
    });
}
