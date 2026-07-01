import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

import styles from './navigation-card.module.scss';

type NavigationCardStyle = CSSProperties & {
    '--navigation-card-icon': string;
};

type NavigationCardProps = {
    description: ReactNode;
    href: string;
    iconSrc: string;
    title: ReactNode;
    className?: string;
};

export function NavigationCard({
    className,
    description,
    href,
    iconSrc,
    title,
}: NavigationCardProps) {
    return (
        <Link
            className={[styles.navigationCard, className].filter(Boolean).join(' ')}
            href={href}
            style={
                {
                    '--navigation-card-icon': `url('${iconSrc}')`,
                } as NavigationCardStyle
            }
        >
            <span className={styles.navigationCard__content}>
                <span className={styles.navigationCard__header}>
                    <span className={styles.navigationCard__icon} aria-hidden="true" />

                    <span className={styles.navigationCard__title}>{title}</span>
                </span>

                <span className={styles.navigationCard__description}>{description}</span>
            </span>
        </Link>
    );
}
