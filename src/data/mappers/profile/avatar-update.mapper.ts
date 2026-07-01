import type { AvatarUpdateDto } from '@/data/dto/profile';

export function mapFileIdToAvatarUpdateDto(fileId: string): AvatarUpdateDto {
    return {
        fileId: fileId,
    };
}
