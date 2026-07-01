import type { Certificate } from '@/domain/certificate';

import type { CertificateDto } from '@/data/dto/certificate';

import { mapEnumDtoToEnumInfo } from '../common';
import { mapFileDtoToAppFile } from '../file';

import { mapCertificateReceiveTypeDtoToCertificateReceiveType } from './certificate-receive-type.mapper';
import { mapCertificateStaffTypeDtoToCertificateStaffType } from './certificate-staff-type.mapper';
import { mapCertificateStatusDtoToCertificateStatus } from './certificate-status.mapper';
import { mapCertificateTypeDtoToCertificateType } from './certificate-type.mapper';
import { mapCertificateUserTypeDtoToCertificateUserType } from './certificate-user-type.mapper';

export function mapCertificateDtoToCertificate(dto: CertificateDto): Certificate {
    return {
        id: dto.id,

        status: mapCertificateStatusDtoToCertificateStatus(dto.status),
        statusInfo: mapEnumDtoToEnumInfo(dto.statusEnumDto),

        type: dto.type ? mapCertificateTypeDtoToCertificateType(dto.type) : null,
        typeInfo: dto.typeEnumDto ? mapEnumDtoToEnumInfo(dto.typeEnumDto) : null,

        staffType: dto.staffType
            ? mapCertificateStaffTypeDtoToCertificateStaffType(dto.staffType)
            : null,
        staffTypeInfo: dto.staffTypeEnumDto ? mapEnumDtoToEnumInfo(dto.staffTypeEnumDto) : null,

        userType: mapCertificateUserTypeDtoToCertificateUserType(dto.userType),
        userTypeInfo: mapEnumDtoToEnumInfo(dto.userTypeEnumDto),

        certificateFile: dto.certificateFile ? mapFileDtoToAppFile(dto.certificateFile) : null,
        signatureFile: dto.signatureFile ? mapFileDtoToAppFile(dto.signatureFile) : null,

        dateOfForming: dto.dateOfForming,

        receiveType: mapCertificateReceiveTypeDtoToCertificateReceiveType(dto.receiveType),
        receiveTypeInfo: mapEnumDtoToEnumInfo(dto.receiveTypeEnumDto),
    };
}
