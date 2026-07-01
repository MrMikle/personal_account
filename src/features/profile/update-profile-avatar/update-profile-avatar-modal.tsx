'use client';

import { useCallback, useState } from 'react';
import { useTranslations } from 'next-intl';
import Cropper, { type Area, type Point } from 'react-easy-crop';

import { Button } from '@/ui/button';
import { ModalPortal } from '@/ui/modal-portal';

import { createCroppedImageFile } from './model/create-cropped-image-file';

import styles from './update-profile-avatar-modal.module.scss';

type UpdateProfileAvatarModalProps = {
    fileName: string;
    imageSrc: string;
    isSubmitting: boolean;
    onClose: () => void;
    onSubmit: (file: File) => Promise<void>;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.1;

export function UpdateProfileAvatarModal({
    fileName,
    imageSrc,
    isSubmitting,
    onClose,
    onSubmit,
}: UpdateProfileAvatarModalProps) {
    const t = useTranslations('Profile');

    const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

    const handleCropComplete = useCallback((_croppedArea: Area, nextCroppedAreaPixels: Area) => {
        setCroppedAreaPixels(nextCroppedAreaPixels);
    }, []);

    const handleSubmit = async () => {
        if (!imageSrc || !croppedAreaPixels) {
            return;
        }

        const croppedFile = await createCroppedImageFile(imageSrc, croppedAreaPixels, fileName);

        await onSubmit(croppedFile);
    };

    return (
        <ModalPortal>
            <div className={styles.updateProfileAvatarModal} role="presentation">
                <button
                    aria-label={t('avatarCancel')}
                    className={styles.updateProfileAvatarModal__backdrop}
                    type="button"
                    onClick={onClose}
                />

                <section
                    aria-modal="true"
                    className={styles.updateProfileAvatarModal__dialog}
                    role="dialog"
                >
                    <div className={styles.updateProfileAvatarModal__header}>
                        <div className={styles.updateProfileAvatarModal__heading}>
                            <h2 className={styles.updateProfileAvatarModal__title}>
                                {t('avatarCropTitle')}
                            </h2>

                            <p className={styles.updateProfileAvatarModal__description}>
                                {t('avatarCropDescription')}
                            </p>
                        </div>

                        <button
                            aria-label={t('avatarCancel')}
                            className={styles.updateProfileAvatarModal__closeButton}
                            disabled={isSubmitting}
                            type="button"
                            onClick={onClose}
                        >
                            ×
                        </button>
                    </div>

                    <div className={styles.updateProfileAvatarModal__cropArea}>
                        <Cropper
                            aspect={1}
                            crop={crop}
                            cropShape="round"
                            image={imageSrc}
                            maxZoom={MAX_ZOOM}
                            minZoom={MIN_ZOOM}
                            showGrid={false}
                            zoom={zoom}
                            onCropChange={setCrop}
                            onCropComplete={handleCropComplete}
                            onZoomChange={setZoom}
                        />
                    </div>

                    <label className={styles.updateProfileAvatarModal__zoom}>
                        <span className={styles.updateProfileAvatarModal__zoomLabel}>
                            {t('avatarZoom')}
                        </span>

                        <input
                            max={MAX_ZOOM}
                            min={MIN_ZOOM}
                            step={ZOOM_STEP}
                            type="range"
                            value={zoom}
                            onChange={(event) => setZoom(Number(event.target.value))}
                        />
                    </label>

                    <div className={styles.updateProfileAvatarModal__actions}>
                        <Button disabled={isSubmitting} variant="plain" onClick={onClose}>
                            {t('avatarCancel')}
                        </Button>

                        <Button
                            disabled={isSubmitting || !croppedAreaPixels}
                            onClick={handleSubmit}
                        >
                            {t('avatarSave')}
                        </Button>
                    </div>
                </section>
            </div>
        </ModalPortal>
    );
}
