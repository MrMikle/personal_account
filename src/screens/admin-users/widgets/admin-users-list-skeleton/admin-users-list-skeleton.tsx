import styles from './admin-users-list-skeleton.module.scss';

const SKELETON_ITEMS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];

export function AdminUsersListSkeleton() {
    return (
        <div className={styles.adminUsersListSkeleton} aria-hidden="true">
            {SKELETON_ITEMS.map((item) => (
                <div key={item} className={styles.adminUsersListSkeleton__item}>
                    <div className={styles.adminUsersListSkeleton__name} />

                    <div className={styles.adminUsersListSkeleton__details}>
                        <div className={styles.adminUsersListSkeleton__detail} />
                        <div className={styles.adminUsersListSkeleton__detailShort} />
                    </div>
                </div>
            ))}
        </div>
    );
}
