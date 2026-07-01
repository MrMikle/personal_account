import { CertificateCreateData } from '@/domain/certificate';

import type { CertificateCreateDto } from '@/data/dto/certificate';

import { mapCertificateReceiveTypeToCertificateReceiveTypeDto } from './certificate-receive-type.mapper';
import { mapCertificateStaffTypeToCertificateStaffTypeDto } from './certificate-staff-type.mapper';
import { mapCertificateTypeToCertificateTypeDto } from './certificate-type.mapper';
import { mapCertificateUserTypeToCertificateUserTypeDto } from './certificate-user-type.mapper';

export function mapCertificateCreateDataToCertificateCreateDto(
    data: CertificateCreateData,
): CertificateCreateDto {
    return {
        type: data.type ? mapCertificateTypeToCertificateTypeDto(data.type) : null,
        staffType: data.staffType
            ? mapCertificateStaffTypeToCertificateStaffTypeDto(data.staffType)
            : null,
        userType: mapCertificateUserTypeToCertificateUserTypeDto(data.userType),
        educationEntryId: data.educationEntryId,
        employeePostId: data.employeePostId,
        receiveType: mapCertificateReceiveTypeToCertificateReceiveTypeDto(data.receiveType),
    };
}
