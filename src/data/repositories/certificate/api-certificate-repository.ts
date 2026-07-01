import type {
    Certificate,
    CertificateCreateData,
    CertificateOwnerParams,
    CertificateRepository,
} from '@/domain/certificate';

import { API_ROUTES, type AuthenticatedHttpClient } from '@/data/api';
import { certificateListDtoSchema } from '@/data/dto/certificate';
import {
    mapCertificateCreateDataToCertificateCreateDto,
    mapCertificateDtoToCertificate,
    mapCertificateUserTypeToCertificateUserTypeDto,
} from '@/data/mappers/certificate';

export class ApiCertificateRepository implements CertificateRepository {
    public constructor(private readonly authenticatedHttpClient: AuthenticatedHttpClient) {}

    public async getByOwner(params: CertificateOwnerParams): Promise<Certificate[]> {
        const userType = mapCertificateUserTypeToCertificateUserTypeDto(params.userType);

        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.certificates.getByOwner(userType, params.ownerId),
        );

        const certificateListDto = certificateListDtoSchema.parse(response);

        return certificateListDto.map(mapCertificateDtoToCertificate);
    }

    public async create(certificateCreateData: CertificateCreateData): Promise<void> {
        const certificateCreateDto =
            mapCertificateCreateDataToCertificateCreateDto(certificateCreateData);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.certificates.create, {
            method: 'POST',
            body: certificateCreateDto,
        });
    }
}
