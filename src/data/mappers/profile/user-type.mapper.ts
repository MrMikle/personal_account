import { UserType } from '@/domain/profile';

import type { UserTypeDto } from '@/data/dto/profile';

const userTypeMap: Record<UserTypeDto, UserType> = {
    Student: UserType.Student,
    Employee: UserType.Employee,
};

export function mapUserTypeDtoToUserType(dto: UserTypeDto): UserType {
    return userTypeMap[dto];
}
