import { UserType } from '@/domain/profile';

import { EventAuditory } from '../enums';

export function getEventAuditoriesByUserTypes(userTypes: UserType[]): EventAuditory[] {
    const auditories = new Set<EventAuditory>([EventAuditory.All]);

    if (userTypes.includes(UserType.Student)) {
        auditories.add(EventAuditory.Students);
    }

    if (userTypes.includes(UserType.Employee)) {
        auditories.add(EventAuditory.Employees);
    }

    return Array.from(auditories);
}
