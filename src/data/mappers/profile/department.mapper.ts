import type { Department } from '@/domain/profile';

import type { DepartmentDto } from '@/data/dto/profile';

export function mapDepartmentDtoToDepartment(dto: DepartmentDto): Department {
    return {
        id: dto.id,
        name: dto.name,
        parentId: dto.parentId,
        email: dto.email,
    };
}
