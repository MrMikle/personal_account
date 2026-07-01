import type { EnumInfo } from '@/domain/common';
import type { AppFile } from '@/domain/file';

import type {
    CertificateReceiveType,
    CertificateStaffType,
    CertificateStatus,
    CertificateType,
    CertificateUserType,
} from '../enums';

export interface Certificate {
    id: string;

    status: CertificateStatus;
    statusInfo: EnumInfo;

    type: CertificateType | null;
    typeInfo: EnumInfo | null;

    staffType: CertificateStaffType | null;
    staffTypeInfo: EnumInfo | null;

    userType: CertificateUserType;
    userTypeInfo: EnumInfo;

    certificateFile: AppFile | null;
    signatureFile: AppFile | null;

    dateOfForming: string | null;

    receiveType: CertificateReceiveType;
    receiveTypeInfo: EnumInfo;
}
