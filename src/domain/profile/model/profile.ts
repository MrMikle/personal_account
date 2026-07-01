import type { AppFile } from '@/domain/file';

import type { Gender, UserType } from '../enums';

import type { Contact } from './contact';
import type { Country } from './country';

export interface Profile {
    id: string;
    email: string | null;
    lastName: string | null;
    firstName: string | null;
    patronymic: string | null;
    birthDate: string;
    gender: Gender;
    avatar: AppFile | null;
    citizenship: Country | null;
    address: string | null;
    contacts: Contact[];
    userTypes: UserType[];
}
