import type { ProfileTab } from '../../model/profile-page.types';

import styles from './profile-tabs.module.scss';

type ProfileTabItem = {
    disabled?: boolean;
    label: string;
    value: ProfileTab;
};

type ProfileTabsProps = {
    activeTab: ProfileTab | null;
    items: ProfileTabItem[];
    onChange: (tab: ProfileTab) => void;
};

export function ProfileTabs({ activeTab, items, onChange }: ProfileTabsProps) {
    return (
        <div className={styles.profileTabs} role="tablist">
            {items.map((item) => (
                <button
                    key={item.value}
                    aria-selected={activeTab === item.value}
                    className={[
                        styles.profileTabs__button,
                        activeTab === item.value ? styles['profileTabs__button--active'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                    disabled={item.disabled}
                    role="tab"
                    type="button"
                    onClick={() => onChange(item.value)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}
