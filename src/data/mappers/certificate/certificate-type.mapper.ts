import { CertificateType } from '@/domain/certificate';

import type { CertificateTypeDto } from '@/data/dto/certificate';

const certificateTypeDtoToDomainMap: Record<CertificateTypeDto, CertificateType> = {
    ForPlaceWhereNeeded: CertificateType.ForPlaceWhereNeeded,
    PensionForKazakhstan: CertificateType.PensionForKazakhstan,
};

const certificateTypeToDtoMap: Record<CertificateType, CertificateTypeDto> = {
    [CertificateType.ForPlaceWhereNeeded]: 'ForPlaceWhereNeeded',
    [CertificateType.PensionForKazakhstan]: 'PensionForKazakhstan',
};

export function mapCertificateTypeDtoToCertificateType(dto: CertificateTypeDto): CertificateType {
    return certificateTypeDtoToDomainMap[dto];
}

export function mapCertificateTypeToCertificateTypeDto(type: CertificateType): CertificateTypeDto {
    return certificateTypeToDtoMap[type];
}
