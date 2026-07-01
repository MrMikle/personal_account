import { CertificateUserType } from '../enums';
import { CertificateCreateData } from '../model';

export function isCertificateOwnerDataValid(
    certificateCreateData: Pick<
        CertificateCreateData,
        'userType' | 'educationEntryId' | 'employeePostId'
    >,
): boolean {
    if (certificateCreateData.userType === CertificateUserType.Student) {
        return Boolean(certificateCreateData.educationEntryId);
    }

    return Boolean(certificateCreateData.employeePostId);
}
