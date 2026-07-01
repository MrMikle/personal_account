import { CertificateReceiveType } from '@/domain/certificate';

import type { CertificateReceiveTypeDto } from '@/data/dto/certificate';

const certificateReceiveTypeDtoToDomainMap: Record<
    CertificateReceiveTypeDto,
    CertificateReceiveType
> = {
    Electronic: CertificateReceiveType.Electronic,
    Paper: CertificateReceiveType.Paper,
};

const certificateReceiveTypeToDtoMap: Record<CertificateReceiveType, CertificateReceiveTypeDto> = {
    [CertificateReceiveType.Electronic]: 'Electronic',
    [CertificateReceiveType.Paper]: 'Paper',
};

export function mapCertificateReceiveTypeDtoToCertificateReceiveType(
    dto: CertificateReceiveTypeDto,
): CertificateReceiveType {
    return certificateReceiveTypeDtoToDomainMap[dto];
}

export function mapCertificateReceiveTypeToCertificateReceiveTypeDto(
    receiveType: CertificateReceiveType,
): CertificateReceiveTypeDto {
    return certificateReceiveTypeToDtoMap[receiveType];
}
