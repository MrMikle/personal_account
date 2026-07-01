import type {
    CertificateReceiveType,
    CertificateStaffType,
    CertificateType,
    CertificateUserType,
} from '../enums';

export interface CertificateCreateData {
    type: CertificateType | null;
    staffType: CertificateStaffType | null;
    userType: CertificateUserType;
    educationEntryId: string | null;
    employeePostId: string | null;
    receiveType: CertificateReceiveType;
}
