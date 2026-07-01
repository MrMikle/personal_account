import type { Employee } from '@/domain/profile';

import type { EmployeeDto } from '@/data/dto/profile';

import { mapEmployeePostDtoToEmployeePost } from './employee-post.mapper';
import { mapExperienceDtoToExperience } from './experience.mapper';

export function mapEmployeeDtoToEmployee(dto: EmployeeDto): Employee {
    return {
        id: dto.id,
        experience: (dto.experience ?? []).map(mapExperienceDtoToExperience),
        posts: (dto.posts ?? []).map(mapEmployeePostDtoToEmployeePost),
    };
}
