import { useRef } from 'react';

import styles from './profile-avatar-card.module.scss';

type ProfileAvatarCardProps = {
    avatarSrc: string | null;
    changeAvatarLabel: string;
    onFileSelect: (file: File) => void;
};

export function ProfileAvatarCard({
    avatarSrc,
    changeAvatarLabel,
    onFileSelect,
}: ProfileAvatarCardProps) {
    const inputRef = useRef<HTMLInputElement | null>(null);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        event.target.value = '';

        if (!file) {
            return;
        }

        onFileSelect(file);
    };

    return (
        <div className={styles.profileAvatarCard}>
            <button
                aria-label={changeAvatarLabel}
                className={styles.profileAvatarCard__button}
                type="button"
                onClick={() => inputRef.current?.click()}
            >
                {avatarSrc ? (
                    <span
                        aria-hidden="true"
                        className={styles.profileAvatarCard__image}
                        style={{ backgroundImage: `url(${avatarSrc})` }}
                    />
                ) : (
                    <span className={styles.profileAvatarCard__placeholder} aria-hidden="true" />
                )}

                <span className={styles.profileAvatarCard__overlay}>{changeAvatarLabel}</span>
            </button>

            <input
                ref={inputRef}
                hidden
                accept="image/*"
                type="file"
                onChange={handleInputChange}
            />
        </div>
    );
}
