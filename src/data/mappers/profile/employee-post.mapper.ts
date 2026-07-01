import type { EmployeePost } from '@/domain/profile';

import type { EmployeePostDto } from '@/data/dto/profile';

import { mapBaseDictionaryDtoToBaseDictionary } from '../common';

import { mapDepartmentDtoToDepartment } from './department.mapper';
import { mapEmploymentTypeDtoToEmploymentType } from './employment-type.mapper';

export function mapEmployeePostDtoToEmployeePost(dto: EmployeePostDto): EmployeePost {
    return {
        id: dto.id,
        rate: dto.rate,
        departments: (dto.departments ?? []).map(mapDepartmentDtoToDepartment),
        postType: mapBaseDictionaryDtoToBaseDictionary(dto.postType),
        postName: mapBaseDictionaryDtoToBaseDictionary(dto.postName),
        dateStart: dto.dateStart,
        dateEnd: dto.dateEnd,
        employmentType: mapEmploymentTypeDtoToEmploymentType(dto.employmentType),
    };
}
