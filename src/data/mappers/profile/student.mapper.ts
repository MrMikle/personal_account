import type { Student } from '@/domain/profile';

import type { StudentDto } from '@/data/dto/profile';

import { mapEducationEntryDtoToEducationEntry } from './education-entry.mapper';

export function mapStudentDtoToStudent(dto: StudentDto): Student {
    return {
        id: dto.id,
        educationEntries: (dto.educationEntries ?? []).map(mapEducationEntryDtoToEducationEntry),
    };
}
