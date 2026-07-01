import type { CertificateUserType } from '@/domain/certificate';
import type { EducationEntry, EmployeePost } from '@/domain/profile';

export type CertificateOwner =
    | {
          type: CertificateUserType.Student;
          data: EducationEntry;
      }
    | {
          type: CertificateUserType.Employee;
          data: EmployeePost;
      };

export type CertificateEntityTabItem = {
    id: string;
    title: string;
    meta: string[];
};

export type CertificateStatusView = 'created' | 'finished' | 'inProcess' | 'ordered';
