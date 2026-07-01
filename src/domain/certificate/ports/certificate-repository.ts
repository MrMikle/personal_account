import type { CertificateCreateData, CertificateOwnerParams } from '../model';
import type { Certificate } from '../model';

export interface CertificateRepository {
    getByOwner(params: CertificateOwnerParams): Promise<Certificate[]>;
    create(certificateCreateData: CertificateCreateData): Promise<void>;
}
