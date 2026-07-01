'use client';

import { type CSSProperties, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { LogoutButton } from '@/features/auth/logout-button';

import { isProfileAvatarUpdatedEvent, PROFILE_AVATAR_UPDATED_EVENT } from '@/domain/profile';

import styles from './app-sidebar.module.scss';

type SidebarItem = {
    href: string;
    iconSrc: string;
    label: string;
};

type SidebarItemStyle = CSSProperties & {
    '--sidebar-icon': string;
};

type SidebarAvatarCache = {
    avatarKey: string;
    objectUrl: string;
};

type AppSidebarProps = {
    isExpanded?: boolean;
    onExpandedChange?: (isExpanded: boolean) => void;
};

let sidebarAvatarCache: SidebarAvatarCache | null = null;

function clearSidebarAvatarCache() {
    if (sidebarAvatarCache) {
        URL.revokeObjectURL(sidebarAvatarCache.objectUrl);
        sidebarAvatarCache = null;
    }
}

function isSidebarItemActive(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar({
    isExpanded: controlledIsExpanded,
    onExpandedChange,
}: AppSidebarProps) {
    const pathname = usePathname();
    const { currentUserStore, fileRepository, profileRepository } = useDependencies();

    const [avatarSrc, setAvatarSrc] = useState<string | null>(
        () => sidebarAvatarCache?.objectUrl ?? null,
    );

    const [internalIsExpanded, setInternalIsExpanded] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    const t = useTranslations('Sidebar');

    const isExpanded = controlledIsExpanded ?? internalIsExpanded;

    const sidebarItems: SidebarItem[] = [
        {
            label: t('profile'),
            href: '/profile',
            iconSrc: '/icons/sidebar/profile.svg',
        },
        {
            label: t('admin'),
            href: '/admin',
            iconSrc: '/icons/sidebar/admin.svg',
        },
        {
            label: t('certificates'),
            href: '/certificates',
            iconSrc: '/icons/sidebar/certificates.svg',
        },
        {
            label: t('usefulServices'),
            href: '/usefulservices',
            iconSrc: '/icons/sidebar/useful-services.svg',
        },
        {
            label: t('events'),
            href: '/events',
            iconSrc: '/icons/sidebar/events.svg',
        },
    ];

    const classNames = [
        styles.appSidebar,
        isExpanded ? styles['appSidebar--expanded'] : styles['appSidebar--collapsed'],
    ]
        .filter(Boolean)
        .join(' ');

    useEffect(() => {
        let isCancelled = false;

        async function loadSidebarAvatarById(avatarId: string) {
            try {
                if (sidebarAvatarCache?.avatarKey === avatarId) {
                    if (!isCancelled) {
                        setAvatarSrc(sidebarAvatarCache.objectUrl);
                    }

                    return;
                }

                const avatarBlob = await fileRepository.download(avatarId);
                const objectUrl = URL.createObjectURL(avatarBlob);

                if (sidebarAvatarCache) {
                    URL.revokeObjectURL(sidebarAvatarCache.objectUrl);
                }

                sidebarAvatarCache = {
                    avatarKey: avatarId,
                    objectUrl,
                };

                if (!isCancelled) {
                    setAvatarSrc(objectUrl);
                }
            } catch {
                clearSidebarAvatarCache();

                if (!isCancelled) {
                    setAvatarSrc(null);
                }
            }
        }

        async function loadSidebarAvatar() {
            try {
                const currentUser = await currentUserStore.getOrLoadCurrentUser(() =>
                    profileRepository.getProfile(),
                );

                if (!currentUser.avatar) {
                    if (!isCancelled) {
                        setAvatarSrc(null);
                    }

                    return;
                }

                await loadSidebarAvatarById(currentUser.avatar.id);
            } catch {
                if (!isCancelled) {
                    setAvatarSrc(null);
                }
            }
        }

        function handleProfileAvatarUpdated(event: Event) {
            if (!isProfileAvatarUpdatedEvent(event)) {
                return;
            }

            void loadSidebarAvatarById(event.detail.avatarId);
        }

        void loadSidebarAvatar();

        window.addEventListener(PROFILE_AVATAR_UPDATED_EVENT, handleProfileAvatarUpdated);

        return () => {
            isCancelled = true;
            window.removeEventListener(PROFILE_AVATAR_UPDATED_EVENT, handleProfileAvatarUpdated);
        };
    }, [currentUserStore, fileRepository, profileRepository]);

    const handleExpandedChange = (nextIsExpanded: boolean) => {
        if (controlledIsExpanded === undefined) {
            setInternalIsExpanded(nextIsExpanded);
        }

        onExpandedChange?.(nextIsExpanded);
    };

    return (
        <aside className={classNames} aria-label={t('mainMenu')}>
            <div className={styles.appSidebar__profile}>
                <div className={styles.appSidebar__avatarWrapper}>
                    <button
                        aria-expanded={isUserMenuOpen}
                        aria-label={
                            isUserMenuOpen ? t('hideProfileActions') : t('showProfileActions')
                        }
                        className={styles.appSidebar__avatar}
                        type="button"
                        onClick={() => setIsUserMenuOpen((currentValue) => !currentValue)}
                    >
                        {avatarSrc ? (
                            <span
                                aria-hidden="true"
                                className={styles.appSidebar__avatarImage}
                                style={{ backgroundImage: `url(${avatarSrc})` }}
                            />
                        ) : (
                            <span
                                className={styles.appSidebar__avatarSkeleton}
                                aria-hidden="true"
                            />
                        )}
                    </button>

                    <button
                        className={styles.appSidebar__toggle}
                        type="button"
                        aria-label={isExpanded ? t('collapse') : t('expand')}
                        aria-expanded={isExpanded}
                        onClick={() => handleExpandedChange(!isExpanded)}
                    >
                        <span className={styles.appSidebar__toggleIcon}>
                            <Image
                                alt=""
                                height={12}
                                src="/icons/chevrons/chevron-white-right.svg"
                                width={8}
                            />
                        </span>
                    </button>
                </div>

                {isUserMenuOpen && (
                    <LogoutButton
                        ariaLabel={t('logout')}
                        className={styles.appSidebar__logoutButton}
                        errorMessage={t('logoutFailed')}
                        successMessage={t('logoutSuccess')}
                        onBeforeRedirect={clearSidebarAvatarCache}
                    >
                        <span className={styles.appSidebar__logoutIcon} aria-hidden="true" />
                    </LogoutButton>
                )}
            </div>

            <nav className={styles.appSidebar__nav}>
                {sidebarItems.map((item) => {
                    const isActive = isSidebarItemActive(pathname, item.href);

                    const itemClassNames = [
                        styles.appSidebar__link,
                        isActive ? styles['appSidebar__link--active'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ');

                    const itemStyle: SidebarItemStyle = {
                        '--sidebar-icon': `url(${item.iconSrc})`,
                    };

                    return (
                        <Link
                            key={item.href}
                            className={itemClassNames}
                            href={item.href}
                            style={itemStyle}
                            title={!isExpanded ? item.label : undefined}
                        >
                            <span className={styles.appSidebar__iconBox} aria-hidden="true">
                                <span className={styles.appSidebar__icon} />
                            </span>

                            <span className={styles.appSidebar__label}>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
