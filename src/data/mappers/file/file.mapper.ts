import type { AppFile } from '@/domain/file';

import type { FileDto } from '@/data/dto/file';

import { mapFileExtensionDtoToFileExtension } from './file-extension.mapper';

export function mapFileDtoToAppFile(dto: FileDto): AppFile {
    return {
        id: dto.id,
        name: dto.name,
        extension: mapFileExtensionDtoToFileExtension(dto.extension),
        size: dto.size,
    };
}
