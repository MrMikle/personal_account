import type { AppFile } from '@/domain/file';
import { Gender } from '@/domain/profile';

export interface UserShort {
    id: string;
    lastName: string | null;
    firstName: string | null;
    patronymic: string | null;
    birthDate: string;
    gender: Gender;
    email: string | null;
    avatar: AppFile | null;
}
