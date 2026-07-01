import type { Employee, Profile, Student } from '../model';

export interface ProfileRepository {
    getProfile(): Promise<Profile>;
    getStudentProfile(): Promise<Student>;
    getEmployeeProfile(): Promise<Employee>;
    updateAvatar(fileId: string): Promise<void>;
}
