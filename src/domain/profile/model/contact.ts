import type { ContactType } from '../enums';

export interface Contact {
    value: string | null;
    type: ContactType;
}
