import { ContactType } from '@/domain/profile';

import type { ContactTypeDto } from '@/data/dto/profile';

const contactTypeMap: Record<ContactTypeDto, ContactType> = {
    Phone: ContactType.Phone,
    Email: ContactType.Email,
    SocialMedia: ContactType.SocialMedia,
};

export function mapContactTypeDtoToContactType(dto: ContactTypeDto): ContactType {
    return contactTypeMap[dto];
}
