import { UserType } from '@/domain/profile';

import { UsefulServiceCategory } from '../enums';

export function getUsefulServiceCategoriesByUserTypes(
    userTypes: UserType[],
): UsefulServiceCategory[] {
    const categories = new Set<UsefulServiceCategory>([UsefulServiceCategory.ForAll]);

    if (userTypes.includes(UserType.Student)) {
        categories.add(UsefulServiceCategory.Students);
    }

    if (userTypes.includes(UserType.Employee)) {
        categories.add(UsefulServiceCategory.Employees);
    }

    return Array.from(categories);
}
