import type { EmployeePost } from './employee-post';
import type { Experience } from './experience';

export interface Employee {
    id: string;
    experience: Experience[];
    posts: EmployeePost[];
}
