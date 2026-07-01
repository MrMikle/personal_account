'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { useUpdateAdminUserAvatar } from '@/features/admin/admin-users/update-admin-user-avatar';
import { UpdateProfileAvatarModal } from '@/features/profile/update-profile-avatar';

import type { AppFile } from '@/domain/file';
import type { Profile } from '@/domain/profile';

import {
    formatAdminUserFullName,
    getSafeAdminUserDetailsErrorMessage,
} from './model/admin-user-details-page.helpers';
import { AdminUserDetailsContent } from './widgets/admin-user-details-content';
import { AdminUserDetailsSkeleton } from './widgets/admin-user-details-skeleton';

import styles from './admin-user-details-page.module.scss';

type AdminUserDetailsPageProps = {
    userId: string;
};

type AdminUserDetailsPageState = {
    avatarSrc: string | null;
    profile: Profile;
};

export function AdminUserDetailsPage({ userId }: AdminUserDetailsPageProps) {
    const { fileRepository, userRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Admin');

    const [pageState, setPageState] = useState<AdminUserDetailsPageState | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const avatarObjectUrlRef = useRef<string | null>(null);

    function revokeCurrentAvatarObjectUrl() {
        const currentAvatarObjectUrl = avatarObjectUrlRef.current;

        if (!currentAvatarObjectUrl) {
            return;
        }

        URL.revokeObjectURL(currentAvatarObjectUrl);
        avatarObjectUrlRef.current = null;
    }

    function handleAvatarUpdated({ avatar, avatarSrc }: { avatar: AppFile; avatarSrc: string }) {
        revokeCurrentAvatarObjectUrl();

        avatarObjectUrlRef.current = avatarSrc;

        setPageState((currentState) => {
            if (!currentState) {
                return currentState;
            }

            return {
                ...currentState,
                avatarSrc,
                profile: {
                    ...currentState.profile,
                    avatar,
                },
            };
        });
    }

    const updateAvatar = useUpdateAdminUserAvatar({
        profile: pageState?.profile ?? null,
        userId,
        onAvatarUpdated: handleAvatarUpdated,
    });

    const fallbackUserName = t('userDetailsPage.user');
    const userFullName = pageState
        ? formatAdminUserFullName(pageState.profile, fallbackUserName)
        : fallbackUserName;

    useEffect(() => {
        let isCancelled = false;
        let avatarObjectUrl: string | null = null;

        async function loadUserDetails() {
            try {
                setIsLoading(true);

                const profile = await userRepository.getProfileById(userId);

                let avatarSrc: string | null = null;

                if (profile.avatar) {
                    const avatarBlob = await fileRepository.download(profile.avatar.id);

                    avatarSrc = URL.createObjectURL(avatarBlob);
                    avatarObjectUrl = avatarSrc;
                }

                if (isCancelled) {
                    if (avatarObjectUrl) {
                        URL.revokeObjectURL(avatarObjectUrl);
                    }

                    return;
                }

                avatarObjectUrlRef.current = avatarObjectUrl;

                setPageState({
                    avatarSrc,
                    profile,
                });
            } catch (error) {
                if (!isCancelled) {
                    showToast({
                        type: 'error',
                        message: getSafeAdminUserDetailsErrorMessage({
                            error,
                            fallback: t('userDetailsPage.loadError'),
                            forbiddenFallback: t('userDetailsPage.forbiddenError'),
                        }),
                    });
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        }

        void loadUserDetails();

        return () => {
            isCancelled = true;
            revokeCurrentAvatarObjectUrl();
        };
    }, [fileRepository, showToast, t, userId, userRepository]);

    return (
        <section className={styles.adminUserDetailsPage} aria-busy={isLoading}>
            <header className={styles.adminUserDetailsPage__header}>
                <h1 className={styles.adminUserDetailsPage__title}>{t('title')}</h1>

                <nav className={styles.adminUserDetailsPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.adminUserDetailsPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.adminUserDetailsPage__breadcrumbSeparator}>/</span>

                    <Link className={styles.adminUserDetailsPage__breadcrumbLink} href="/admin">
                        {t('title')}
                    </Link>

                    <span className={styles.adminUserDetailsPage__breadcrumbSeparator}>/</span>

                    <Link
                        className={styles.adminUserDetailsPage__breadcrumbLink}
                        href="/admin/users"
                    >
                        {t('usersPage.title')}
                    </Link>

                    <span className={styles.adminUserDetailsPage__breadcrumbSeparator}>/</span>

                    <span
                        aria-current="page"
                        className={styles.adminUserDetailsPage__breadcrumbCurrent}
                    >
                        {userFullName}
                    </span>
                </nav>
            </header>

            {isLoading && <AdminUserDetailsSkeleton />}

            {!isLoading && !pageState && (
                <p className={styles.adminUserDetailsPage__message}>
                    {t('userDetailsPage.loadError')}
                </p>
            )}

            {!isLoading && pageState && (
                <>
                    <h2 className={styles.adminUserDetailsPage__fullName}>{userFullName}</h2>

                    <AdminUserDetailsContent
                        avatarSrc={pageState.avatarSrc}
                        profile={pageState.profile}
                        onAvatarFileSelect={updateAvatar.handleAvatarFileSelect}
                    />
                </>
            )}

            {updateAvatar.avatarCropImageSrc && (
                <UpdateProfileAvatarModal
                    key={updateAvatar.avatarCropImageSrc}
                    fileName={updateAvatar.avatarCropFileName}
                    imageSrc={updateAvatar.avatarCropImageSrc}
                    isSubmitting={updateAvatar.isAvatarUpdating}
                    onClose={updateAvatar.handleAvatarCropClose}
                    onSubmit={updateAvatar.handleAvatarCroppedSubmit}
                />
            )}
        </section>
    );
}
