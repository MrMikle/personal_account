import Link from 'next/link';

import styles from './admin-user-list-item.module.scss';

type AdminUserListItemProps = {
    birthDate: string;
    birthDateLabel: string;
    email: string;
    emailLabel: string;
    fullName: string;
    href: string;
};

export function AdminUserListItem({
    birthDate,
    birthDateLabel,
    email,
    emailLabel,
    fullName,
    href,
}: AdminUserListItemProps) {
    return (
        <Link className={styles.adminUserListItem} href={href}>
            <span className={styles.adminUserListItem__name}>{fullName}</span>

            <span className={styles.adminUserListItem__details}>
                <span className={styles.adminUserListItem__detail}>
                    <span className={styles.adminUserListItem__label}>{birthDateLabel}</span>

                    <span className={styles.adminUserListItem__value}>{birthDate}</span>
                </span>

                <span className={styles.adminUserListItem__detail}>
                    <span className={styles.adminUserListItem__label}>{emailLabel}</span>

                    <span className={styles.adminUserListItem__value}>{email}</span>
                </span>
            </span>
        </Link>
    );
}
