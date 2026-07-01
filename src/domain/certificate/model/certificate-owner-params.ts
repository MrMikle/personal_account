import type { CertificateUserType } from '../enums';

export interface CertificateOwnerParams {
    userType: CertificateUserType;
    ownerId: string;
}
