import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import type { AppFile } from '@/domain/file';
import type { Profile } from '@/domain/profile';

type UseUpdateAdminUserAvatarOptions = {
    profile: Profile | null;
    userId: string;
    onAvatarUpdated: (data: { avatar: AppFile; avatarSrc: string }) => void;
};

export function useUpdateAdminUserAvatar({
    profile,
    userId,
    onAvatarUpdated,
}: UseUpdateAdminUserAvatarOptions) {
    const { fileRepository, userRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Admin');

    const [avatarCropImageSrc, setAvatarCropImageSrc] = useState<string | null>(null);
    const [avatarCropFileName, setAvatarCropFileName] = useState('');
    const [isAvatarUpdating, setIsAvatarUpdating] = useState(false);

    function handleAvatarFileSelect(file: File) {
        if (!file.type.startsWith('image/')) {
            showToast({
                type: 'error',
                message: t('userDetailsPage.avatarInvalidFile'),
            });

            return;
        }

        if (avatarCropImageSrc) {
            URL.revokeObjectURL(avatarCropImageSrc);
        }

        setAvatarCropFileName(file.name);
        setAvatarCropImageSrc(URL.createObjectURL(file));
    }

    function handleAvatarCropClose() {
        if (avatarCropImageSrc) {
            URL.revokeObjectURL(avatarCropImageSrc);
        }

        setAvatarCropImageSrc(null);
        setAvatarCropFileName('');
    }

    async function handleAvatarCroppedSubmit(croppedFile: File) {
        if (!profile) {
            showToast({
                type: 'error',
                message: t('userDetailsPage.avatarUpdateFailed'),
            });

            return;
        }

        try {
            setIsAvatarUpdating(true);

            const uploadedFile = await fileRepository.upload(croppedFile);

            await userRepository.updateAvatar(userId, uploadedFile.id);

            const avatarBlob = await fileRepository.download(uploadedFile.id);
            const nextAvatarSrc = URL.createObjectURL(avatarBlob);

            onAvatarUpdated({
                avatar: uploadedFile,
                avatarSrc: nextAvatarSrc,
            });

            handleAvatarCropClose();

            showToast({
                type: 'success',
                message: t('userDetailsPage.avatarUpdateSuccess'),
            });
        } catch {
            showToast({
                type: 'error',
                message: t('userDetailsPage.avatarUpdateFailed'),
            });
        } finally {
            setIsAvatarUpdating(false);
        }
    }

    return {
        avatarCropFileName,
        avatarCropImageSrc,
        handleAvatarCropClose,
        handleAvatarCroppedSubmit,
        handleAvatarFileSelect,
        isAvatarUpdating,
    };
}
