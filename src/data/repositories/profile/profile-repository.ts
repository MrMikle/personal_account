import type { Employee, Profile, ProfileRepository, Student } from '@/domain/profile';

import { API_ROUTES, type AuthenticatedHttpClient } from '@/data/api';
import { employeeDtoSchema, profileDtoSchema, studentDtoSchema } from '@/data/dto/profile';
import {
    mapEmployeeDtoToEmployee,
    mapFileIdToAvatarUpdateDto,
    mapProfileDtoToProfile,
    mapStudentDtoToStudent,
} from '@/data/mappers/profile';

export class ApiProfileRepository implements ProfileRepository {
    public constructor(private readonly authenticatedHttpClient: AuthenticatedHttpClient) {}

    public async getProfile(): Promise<Profile> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.profile.getProfile,
        );

        const profileDto = profileDtoSchema.parse(response);

        return mapProfileDtoToProfile(profileDto);
    }

    public async getStudentProfile(): Promise<Student> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.profile.getStudent,
        );

        const studentDto = studentDtoSchema.parse(response);

        return mapStudentDtoToStudent(studentDto);
    }

    public async getEmployeeProfile(): Promise<Employee> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.profile.getEmployee,
        );

        const employeeDto = employeeDtoSchema.parse(response);

        return mapEmployeeDtoToEmployee(employeeDto);
    }

    public async updateAvatar(fileId: string): Promise<void> {
        const avatarUpdateDto = mapFileIdToAvatarUpdateDto(fileId);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.profile.updateAvatar, {
            method: 'PUT',
            body: avatarUpdateDto,
        });
    }
}
