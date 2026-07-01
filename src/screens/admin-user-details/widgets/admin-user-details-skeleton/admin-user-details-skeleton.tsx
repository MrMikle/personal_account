import styles from './admin-user-details-skeleton.module.scss';

const PERSONAL_DATA_ROWS = ['gender', 'birth-date', 'email'];
const CONTACT_ROWS = ['phone', 'contact-email', 'address'];

export function AdminUserDetailsSkeleton() {
    return (
        <div className={styles.adminUserDetailsSkeleton} aria-hidden="true">
            <div className={styles.adminUserDetailsSkeleton__fullName} />

            <div className={styles.adminUserDetailsSkeleton__content}>
                <div className={styles.adminUserDetailsSkeleton__avatar} />

                <div className={styles.adminUserDetailsSkeleton__main}>
                    <section className={styles.adminUserDetailsSkeleton__card}>
                        <div className={styles.adminUserDetailsSkeleton__cardTitle} />

                        <div className={styles.adminUserDetailsSkeleton__rows}>
                            {PERSONAL_DATA_ROWS.map((row) => (
                                <div key={row} className={styles.adminUserDetailsSkeleton__row}>
                                    <div className={styles.adminUserDetailsSkeleton__label} />
                                    <div className={styles.adminUserDetailsSkeleton__value} />
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className={styles.adminUserDetailsSkeleton__card}>
                        <div className={styles.adminUserDetailsSkeleton__cardTitle} />

                        <div className={styles.adminUserDetailsSkeleton__rows}>
                            {CONTACT_ROWS.map((row) => (
                                <div key={row} className={styles.adminUserDetailsSkeleton__row}>
                                    <div className={styles.adminUserDetailsSkeleton__label} />
                                    <div className={styles.adminUserDetailsSkeleton__value} />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
