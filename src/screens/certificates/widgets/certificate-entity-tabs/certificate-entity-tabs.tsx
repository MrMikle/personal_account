import type { CertificateEntityTabItem } from '../../model/certificates-page.types';

import styles from './certificate-entity-tabs.module.scss';

type CertificateEntityTabsProps = {
    activeId: string | null;
    items: CertificateEntityTabItem[];
    onChange: (id: string) => void;
};

export function CertificateEntityTabs({ activeId, items, onChange }: CertificateEntityTabsProps) {
    return (
        <div className={styles.certificateEntityTabs}>
            <div className={styles.certificateEntityTabs__scroll}>
                {items.map((item) => (
                    <button
                        key={item.id}
                        className={[
                            styles.certificateEntityTabs__tab,
                            activeId === item.id
                                ? styles['certificateEntityTabs__tab--active']
                                : null,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        type="button"
                        onClick={() => onChange(item.id)}
                    >
                        <span className={styles.certificateEntityTabs__title}>{item.title}</span>

                        {item.meta.map((metaItem) => (
                            <span key={metaItem} className={styles.certificateEntityTabs__meta}>
                                {metaItem}
                            </span>
                        ))}
                    </button>
                ))}
            </div>
        </div>
    );
}
