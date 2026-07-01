import type { Area } from 'react-easy-crop';

const CROPPED_AVATAR_SIZE = 512;
const CROPPED_AVATAR_MIME_TYPE = 'image/jpeg';
const CROPPED_AVATAR_QUALITY = 0.92;

function createImage(imageSrc: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.addEventListener('load', () => resolve(image));
        image.addEventListener('error', reject);

        image.src = imageSrc;
    });
}

function getAvatarFileName(originalFileName: string) {
    const fileNameWithoutExtension = originalFileName.replace(/\.[^/.]+$/, '');

    return `${fileNameWithoutExtension || 'avatar'}.jpg`;
}

export async function createCroppedImageFile(
    imageSrc: string,
    croppedAreaPixels: Area,
    originalFileName: string,
): Promise<File> {
    const image = await createImage(imageSrc);

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context) {
        throw new Error('Canvas context is not available');
    }

    canvas.width = CROPPED_AVATAR_SIZE;
    canvas.height = CROPPED_AVATAR_SIZE;

    context.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        CROPPED_AVATAR_SIZE,
        CROPPED_AVATAR_SIZE,
    );

    const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
            (result) => {
                if (!result) {
                    reject(new Error('Could not create cropped image'));
                    return;
                }

                resolve(result);
            },
            CROPPED_AVATAR_MIME_TYPE,
            CROPPED_AVATAR_QUALITY,
        );
    });

    return new File([blob], getAvatarFileName(originalFileName), {
        type: CROPPED_AVATAR_MIME_TYPE,
    });
}
