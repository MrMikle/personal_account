import { CertificateStatus } from '@/domain/certificate';

import type { CertificateStatusDto } from '@/data/dto/certificate';

const certificateStatusDtoToDomainMap: Record<CertificateStatusDto, CertificateStatus> = {
    Created: CertificateStatus.Created,
    InProcess: CertificateStatus.InProcess,
    Finished: CertificateStatus.Finished,
};

export function mapCertificateStatusDtoToCertificateStatus(
    dto: CertificateStatusDto,
): CertificateStatus {
    return certificateStatusDtoToDomainMap[dto];
}
