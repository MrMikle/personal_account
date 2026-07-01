import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import type { AppFile } from '@/domain/file';
import type { Profile } from '@/domain/profile';
import { notifyProfileAvatarUpdated } from '@/domain/profile';

type UseUpdateProfileAvatarOptions = {
    profile: Profile | null;
    onAvatarUpdated: (data: { avatar: AppFile; avatarSrc: string }) => void;
};

export function useUpdateProfileAvatar({
    profile,
    onAvatarUpdated,
}: UseUpdateProfileAvatarOptions) {
    const { currentUserStore, fileRepository, profileRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Profile');

    const [avatarCropImageSrc, setAvatarCropImageSrc] = useState<string | null>(null);
    const [avatarCropFileName, setAvatarCropFileName] = useState('');
    const [isAvatarUpdating, setIsAvatarUpdating] = useState(false);

    function handleAvatarFileSelect(file: File) {
        if (!file.type.startsWith('image/')) {
            showToast({
                type: 'error',
                message: t('avatarInvalidFile'),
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
                message: t('avatarUpdateFailed'),
            });

            return;
        }

        try {
            setIsAvatarUpdating(true);

            const uploadedFile = await fileRepository.upload(croppedFile);

            await profileRepository.updateAvatar(uploadedFile.id);

            currentUserStore.setCurrentUser({
                ...profile,
                avatar: uploadedFile,
            });

            const avatarBlob = await fileRepository.download(uploadedFile.id);
            const nextAvatarSrc = URL.createObjectURL(avatarBlob);

            onAvatarUpdated({
                avatar: uploadedFile,
                avatarSrc: nextAvatarSrc,
            });

            notifyProfileAvatarUpdated(uploadedFile.id);

            handleAvatarCropClose();

            showToast({
                type: 'success',
                message: t('avatarUpdateSuccess'),
            });
        } catch {
            showToast({
                type: 'error',
                message: t('avatarUpdateFailed'),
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
