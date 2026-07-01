import type { BaseDictionary } from '@/domain/common';

import type { BaseDictionaryDto } from '@/data/dto/common';

export function mapBaseDictionaryDtoToBaseDictionary(dto: BaseDictionaryDto): BaseDictionary {
    return {
        id: dto.id,
        name: dto.name,
    };
}
