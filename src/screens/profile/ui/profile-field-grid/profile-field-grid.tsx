import styles from './profile-field-grid.module.scss';

type ProfileFieldGridItem = {
    label: string;
    value: string;
    isWide?: boolean;
};

type ProfileFieldGridRow = ProfileFieldGridItem[];

type ProfileFieldGridProps = {
    items: ProfileFieldGridItem[];
};

function getFieldRows(items: ProfileFieldGridItem[]): ProfileFieldGridRow[] {
    const rows: ProfileFieldGridRow[] = [];
    let currentRow: ProfileFieldGridItem[] = [];

    items.forEach((item) => {
        if (item.isWide) {
            if (currentRow.length > 0) {
                rows.push(currentRow);
                currentRow = [];
            }

            rows.push([item]);

            return;
        }

        currentRow.push(item);

        if (currentRow.length === 2) {
            rows.push(currentRow);
            currentRow = [];
        }
    });

    if (currentRow.length > 0) {
        rows.push(currentRow);
    }

    return rows;
}

export function ProfileFieldGrid({ items }: ProfileFieldGridProps) {
    const rows = getFieldRows(items);

    return (
        <dl className={styles.profileFieldGrid}>
            {rows.map((row, rowIndex) => (
                <div
                    key={row.map((item) => item.label).join('-') || rowIndex}
                    className={[
                        styles.profileFieldGrid__row,
                        row.length === 1 ? styles['profileFieldGrid__row--single'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    {row.map((item, itemIndex) => (
                        <div
                            key={`${item.label}-${itemIndex}`}
                            className={styles.profileFieldGrid__item}
                        >
                            <dt className={styles.profileFieldGrid__label}>{item.label}</dt>
                            <dd className={styles.profileFieldGrid__value}>{item.value}</dd>
                        </div>
                    ))}
                </div>
            ))}
        </dl>
    );
}
