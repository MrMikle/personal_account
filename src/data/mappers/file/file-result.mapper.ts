import type { UploadedFile } from '@/domain/file';

import type { FileResultDto } from '@/data/dto/file';

import { mapFileExtensionDtoToFileExtension } from './file-extension.mapper';

export function mapFileResultDtoToUploadedFile(dto: FileResultDto): UploadedFile {
    return {
        id: dto.id,
        name: dto.name,
        extension: mapFileExtensionDtoToFileExtension(dto.extension),
        size: dto.size,
    };
}
