import type { ReactNode } from 'react';

import styles from './profile-info-card.module.scss';

type ProfileInfoCardProps = {
    children: ReactNode;
    title: string;
};

export function ProfileInfoCard({ children, title }: ProfileInfoCardProps) {
    return (
        <section className={styles.profileInfoCard}>
            <h2 className={styles.profileInfoCard__title}>{title}</h2>

            <div className={styles.profileInfoCard__content}>{children}</div>
        </section>
    );
}
