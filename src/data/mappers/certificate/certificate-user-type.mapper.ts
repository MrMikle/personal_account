import { CertificateUserType } from '@/domain/certificate';

import type { CertificateUserTypeDto } from '@/data/dto/certificate';

const certificateUserTypeDtoToDomainMap: Record<CertificateUserTypeDto, CertificateUserType> = {
    Student: CertificateUserType.Student,
    Employee: CertificateUserType.Employee,
};

const certificateUserTypeToDtoMap: Record<CertificateUserType, CertificateUserTypeDto> = {
    [CertificateUserType.Student]: 'Student',
    [CertificateUserType.Employee]: 'Employee',
};

export function mapCertificateUserTypeDtoToCertificateUserType(
    dto: CertificateUserTypeDto,
): CertificateUserType {
    return certificateUserTypeDtoToDomainMap[dto];
}

export function mapCertificateUserTypeToCertificateUserTypeDto(
    userType: CertificateUserType,
): CertificateUserTypeDto {
    return certificateUserTypeToDtoMap[userType];
}
