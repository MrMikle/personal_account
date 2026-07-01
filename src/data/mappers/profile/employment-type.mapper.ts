import { EmploymentType } from '@/domain/profile';

import type { EmploymentTypeDto } from '@/data/dto/profile';

const employmentTypeMap: Record<EmploymentTypeDto, EmploymentType> = {
    MainPlace: EmploymentType.MainPlace,
    PartTime: EmploymentType.PartTime,
    InnerPartTime: EmploymentType.InnerPartTime,
    Freelance: EmploymentType.Freelance,
};

export function mapEmploymentTypeDtoToEmploymentType(dto: EmploymentTypeDto): EmploymentType {
    return employmentTypeMap[dto];
}
