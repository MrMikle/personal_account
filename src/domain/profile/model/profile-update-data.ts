import { Gender } from '@/domain/profile';

export interface ProfileUpdateData {
    lastName: string | null;
    firstName: string | null;
    patronymic: string | null;
    birthDate: string;
    gender: Gender;
}
