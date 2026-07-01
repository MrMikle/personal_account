import type { BaseDictionary } from '@/domain/common';

import type { EmploymentType } from '../enums';

import type { Department } from './department';

export interface EmployeePost {
    id: string;
    rate: number;
    departments: Department[];
    postType: BaseDictionary;
    postName: BaseDictionary;
    dateStart: string | null;
    dateEnd: string | null;
    employmentType: EmploymentType;
}
