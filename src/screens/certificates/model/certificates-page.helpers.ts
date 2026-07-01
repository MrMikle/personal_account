import {
    type Certificate,
    CertificateReceiveType,
    CertificateStatus,
    CertificateUserType,
} from '@/domain/certificate';
import type { EducationEntry, EmployeePost } from '@/domain/profile';
import { UserType } from '@/domain/profile';

import type { CertificateOwner, CertificateStatusView } from './certificates-page.types';

export function mapProfileUserTypeToCertificateUserType(userType: UserType): CertificateUserType {
    if (userType === UserType.Employee) {
        return CertificateUserType.Employee;
    }

    return CertificateUserType.Student;
}

export function getCertificateUserTypes(userTypes: UserType[]): CertificateUserType[] {
    const certificateUserTypes = userTypes.map(mapProfileUserTypeToCertificateUserType);

    return Array.from(new Set(certificateUserTypes));
}

export function formatNullableText(value: number | string | null | undefined) {
    if (value === null || value === undefined || value === '') {
        return '—';
    }

    return String(value);
}

export function formatDateTime(value: string | null, locale: string) {
    if (!value) {
        return '—';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return '—';
    }

    const formattedDate = new Intl.DateTimeFormat(locale, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(date);

    const formattedTime = new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    }).format(date);

    return `${formattedDate} ${formattedTime}`;
}

export function getEducationEntryTitle(educationEntry: EducationEntry) {
    return formatNullableText(educationEntry.faculty.name);
}

export function getEmployeePostTitle(post: EmployeePost) {
    return formatNullableText(post.postName.name);
}

export function getEmployeePostDepartments(post: EmployeePost) {
    const departments = post.departments
        .map((department) => department.name)
        .filter(Boolean)
        .join(', ');

    return departments || '—';
}

export function getCertificateOwnerId(owner: CertificateOwner | null) {
    return owner?.data.id ?? null;
}

export function getCertificateStatusView(certificate: Certificate): CertificateStatusView {
    if (certificate.status === CertificateStatus.InProcess) {
        return 'inProcess';
    }

    if (certificate.status === CertificateStatus.Finished) {
        return 'finished';
    }

    if (certificate.receiveType === CertificateReceiveType.Paper) {
        return 'ordered';
    }

    return 'created';
}
