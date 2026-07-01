import type { PagedList } from '@/domain/common';
import type { Employee, Profile, ProfileUpdateData, Student } from '@/domain/profile';
import type { ProfileShort, UserListParams, UserRepository } from '@/domain/user';

import { API_ROUTES, type AuthenticatedHttpClient, createPathWithSearchParams } from '@/data/api';
import { employeeDtoSchema, profileDtoSchema, studentDtoSchema } from '@/data/dto/profile';
import { profileShortDtoPagedListSchema } from '@/data/dto/user';
import { mapPagedListDtoToPagedList } from '@/data/mappers/common';
import {
    mapEmployeeDtoToEmployee,
    mapFileIdToAvatarUpdateDto,
    mapProfileDtoToProfile,
    mapProfileUpdateDataToProfileUpdateDto,
    mapStudentDtoToStudent,
} from '@/data/mappers/profile';
import {
    mapProfileShortDtoToProfileShort,
    mapUserListParamsToSearchParams,
} from '@/data/mappers/user';

export class ApiUserRepository implements UserRepository {
    public constructor(private readonly authenticatedHttpClient: AuthenticatedHttpClient) {}

    public async getList(params: UserListParams): Promise<PagedList<ProfileShort>> {
        const searchParams = mapUserListParamsToSearchParams(params);

        const path = createPathWithSearchParams(API_ROUTES.user.getList, searchParams);

        const response = await this.authenticatedHttpClient.request<unknown>(path);

        const profileShortDtoPagedList = profileShortDtoPagedListSchema.parse(response);

        return mapPagedListDtoToPagedList(
            profileShortDtoPagedList,
            mapProfileShortDtoToProfileShort,
        );
    }

    public async getProfileById(userId: string): Promise<Profile> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.user.getProfileById(userId),
        );

        const profileDto = profileDtoSchema.parse(response);

        return mapProfileDtoToProfile(profileDto);
    }

    public async updateProfile(
        userId: string,
        profileUpdateData: ProfileUpdateData,
    ): Promise<void> {
        const profileUpdateDto = mapProfileUpdateDataToProfileUpdateDto(profileUpdateData);

        await this.authenticatedHttpClient.request<void>(
            API_ROUTES.user.updateProfileById(userId),
            {
                method: 'PUT',
                body: profileUpdateDto,
            },
        );
    }

    public async getStudentById(userId: string): Promise<Student> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.user.getStudentById(userId),
        );

        const studentDto = studentDtoSchema.parse(response);

        return mapStudentDtoToStudent(studentDto);
    }

    public async getEmployeeById(userId: string): Promise<Employee> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.user.getEmployeeById(userId),
        );

        const employeeDto = employeeDtoSchema.parse(response);

        return mapEmployeeDtoToEmployee(employeeDto);
    }

    public async updateAvatar(userId: string, fileId: string): Promise<void> {
        const avatarUpdateDto = mapFileIdToAvatarUpdateDto(fileId);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.user.updateAvatarById(userId), {
            method: 'PUT',
            body: avatarUpdateDto,
        });
    }
}
