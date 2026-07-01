import type { EnumInfo } from '@/domain/common';

import type { EnumDto } from '@/data/dto/common';

export function mapEnumDtoToEnumInfo(dto: EnumDto): EnumInfo {
    return {
        value: dto.value,
        name: dto.name,
        displayName: dto.displayName,
    };
}
