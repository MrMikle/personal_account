import { UserType } from '../enums';
import type { Profile } from '../model';

export function hasEmployeeTab(profile: Profile): boolean {
    return profile.userTypes.includes(UserType.Employee);
}
