import { UserType } from '../enums';
import type { Profile } from '../model';

export function hasStudentTab(profile: Profile): boolean {
    return profile.userTypes.includes(UserType.Student);
}
