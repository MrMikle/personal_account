import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { NavigationCard } from './ui/navigation-card';

import styles from './admin-page.module.scss';

type AdminMenuItem = {
    descriptionKey: string;
    href: string;
    iconSrc: string;
    titleKey: string;
};

const ADMIN_MENU_ITEMS: AdminMenuItem[] = [
    {
        titleKey: 'cards.users.title',
        descriptionKey: 'cards.users.description',
        href: '/admin/users',
        iconSrc: '/icons/sidebar/profile.svg',
    },
    {
        titleKey: 'cards.usefulServices.title',
        descriptionKey: 'cards.usefulServices.description',
        href: '/admin/usefulservices',
        iconSrc: '/icons/sidebar/useful-services.svg',
    },
    {
        titleKey: 'cards.events.title',
        descriptionKey: 'cards.events.description',
        href: '/admin/events',
        iconSrc: '/icons/sidebar/events.svg',
    },
];

export function AdminPage() {
    const t = useTranslations('Admin');

    return (
        <section className={styles.adminPage}>
            <header className={styles.adminPage__header}>
                <h1 className={styles.adminPage__title}>{t('title')}</h1>

                <nav className={styles.adminPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.adminPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.adminPage__breadcrumbSeparator}>/</span>

                    <span aria-current="page" className={styles.adminPage__breadcrumbCurrent}>
                        {t('title')}
                    </span>
                </nav>
            </header>

            <div className={styles.adminPage__cards}>
                {ADMIN_MENU_ITEMS.map((item) => (
                    <NavigationCard
                        key={item.href}
                        description={t(item.descriptionKey)}
                        href={item.href}
                        iconSrc={item.iconSrc}
                        title={t(item.titleKey)}
                    />
                ))}
            </div>
        </section>
    );
}
