import styles from './profile-info-row.module.scss';

type ProfileInfoRowProps = {
    label: string;
    value: string;
};

export function ProfileInfoRow({ label, value }: ProfileInfoRowProps) {
    return (
        <div className={styles.profileInfoRow}>
            <p className={styles.profileInfoRow__label}>{label}</p>
            <p className={styles.profileInfoRow__value}>{value}</p>
        </div>
    );
}
