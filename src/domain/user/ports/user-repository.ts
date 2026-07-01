import type { PagedList } from '@/domain/common';
import type { Employee, Profile, Student } from '@/domain/profile';
import type { ProfileUpdateData } from '@/domain/profile';

import type { ProfileShort, UserListParams } from '../model';

export interface UserRepository {
    getList(params: UserListParams): Promise<PagedList<ProfileShort>>;
    getProfileById(userId: string): Promise<Profile>;
    updateProfile(userId: string, profileUpdateData: ProfileUpdateData): Promise<void>;
    getStudentById(userId: string): Promise<Student>;
    getEmployeeById(userId: string): Promise<Employee>;
    updateAvatar(userId: string, fileId: string): Promise<void>;
}
