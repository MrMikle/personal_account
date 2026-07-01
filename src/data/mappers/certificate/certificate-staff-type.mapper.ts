import { CertificateStaffType } from '@/domain/certificate';

import type { CertificateStaffTypeDto } from '@/data/dto/certificate';

const certificateStaffTypeDtoToDomainMap: Record<CertificateStaffTypeDto, CertificateStaffType> = {
    ForPlaceOfWork: CertificateStaffType.ForPlaceOfWork,
    ForExperience: CertificateStaffType.ForExperience,
    ForVisa: CertificateStaffType.ForVisa,
    ForWorkBookCopy: CertificateStaffType.ForWorkBookCopy,
};

const certificateStaffTypeToDtoMap: Record<CertificateStaffType, CertificateStaffTypeDto> = {
    [CertificateStaffType.ForPlaceOfWork]: 'ForPlaceOfWork',
    [CertificateStaffType.ForExperience]: 'ForExperience',
    [CertificateStaffType.ForVisa]: 'ForVisa',
    [CertificateStaffType.ForWorkBookCopy]: 'ForWorkBookCopy',
};

export function mapCertificateStaffTypeDtoToCertificateStaffType(
    dto: CertificateStaffTypeDto,
): CertificateStaffType {
    return certificateStaffTypeDtoToDomainMap[dto];
}

export function mapCertificateStaffTypeToCertificateStaffTypeDto(
    staffType: CertificateStaffType,
): CertificateStaffTypeDto {
    return certificateStaffTypeToDtoMap[staffType];
}
