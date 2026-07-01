import type { EducationEntry } from './education-entry';

export interface Student {
    id: string;
    educationEntries: EducationEntry[];
}
