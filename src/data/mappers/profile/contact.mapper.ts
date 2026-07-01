import type { Contact } from '@/domain/profile';

import type { ContactDto } from '@/data/dto/profile';

import { mapContactTypeDtoToContactType } from './contact-type.mapper';

export function mapContactDtoToContact(dto: ContactDto): Contact {
    return {
        value: dto.value,
        type: mapContactTypeDtoToContactType(dto.type),
    };
}
