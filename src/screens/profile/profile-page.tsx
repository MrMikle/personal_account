'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import {
    UpdateProfileAvatarModal,
    useUpdateProfileAvatar,
} from '@/features/profile/update-profile-avatar';

import type { AppFile } from '@/domain/file';
import type { Employee, Profile, Student } from '@/domain/profile';
import { hasEmployeeTab, hasStudentTab } from '@/domain/profile';

import { isHttpStatusError } from '@/utils/errors';

import { formatProfileFullName, getInitialProfileTab } from './model/profile-page.helpers';
import type { ProfileTab } from './model/profile-page.types';
import { ProfileDetailsPanel } from './widgets/profile-details-panel';
import { ProfilePageSkeleton } from './widgets/profile-page-skeleton';
import { ProfileSummaryColumn } from './widgets/profile-summary-column';

import styles from './profile-page.module.scss';

type ProfilePageState = {
    avatarSrc: string | null;
    employee: Employee | null;
    profile: Profile;
    student: Student | null;
};

function isNotFoundError(error: unknown) {
    return isHttpStatusError(error, 404);
}

export function ProfilePage() {
    const { currentUserStore, fileRepository, profileRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Profile');

    const [pageState, setPageState] = useState<ProfilePageState | null>(null);
    const [activeTab, setActiveTab] = useState<ProfileTab | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const avatarObjectUrlRef = useRef<string | null>(null);

    const revokeCurrentAvatarObjectUrl = () => {
        const currentAvatarObjectUrl = avatarObjectUrlRef.current;

        if (!currentAvatarObjectUrl) {
            return;
        }

        URL.revokeObjectURL(currentAvatarObjectUrl);
        avatarObjectUrlRef.current = null;
    };

    const handleAvatarUpdated = ({ avatar, avatarSrc }: { avatar: AppFile; avatarSrc: string }) => {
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
    };

    const updateAvatar = useUpdateProfileAvatar({
        profile: pageState?.profile ?? null,
        onAvatarUpdated: handleAvatarUpdated,
    });

    useEffect(() => {
        let isCancelled = false;
        let avatarObjectUrl: string | null = null;

        async function loadProfilePage() {
            try {
                setIsLoading(true);

                const profile = await profileRepository.getProfile();
                currentUserStore.setCurrentUser(profile);

                const [student, employee, avatarBlob] = await Promise.all([
                    hasStudentTab(profile)
                        ? profileRepository.getStudentProfile().catch((error) => {
                              if (isNotFoundError(error)) {
                                  return null;
                              }

                              throw error;
                          })
                        : Promise.resolve(null),

                    hasEmployeeTab(profile)
                        ? profileRepository.getEmployeeProfile().catch((error) => {
                              if (isNotFoundError(error)) {
                                  return null;
                              }

                              throw error;
                          })
                        : Promise.resolve(null),

                    profile.avatar
                        ? fileRepository.download(profile.avatar.id)
                        : Promise.resolve(null),
                ]);

                if (avatarBlob) {
                    avatarObjectUrl = URL.createObjectURL(avatarBlob);
                }

                if (isCancelled) {
                    if (avatarObjectUrl) {
                        URL.revokeObjectURL(avatarObjectUrl);
                    }

                    return;
                }

                const hasEducation = Boolean(student?.educationEntries.length);
                const hasWork = Boolean(employee?.experience.length || employee?.posts.length);

                if (!isCancelled) {
                    avatarObjectUrlRef.current = avatarObjectUrl;

                    setPageState({
                        avatarSrc: avatarObjectUrl,
                        employee,
                        profile,
                        student,
                    });

                    setActiveTab(
                        getInitialProfileTab({
                            hasEducation,
                            hasWork,
                        }),
                    );
                }
            } catch {
                if (!isCancelled) {
                    showToast({
                        type: 'error',
                        message: t('loadError'),
                    });
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        }

        void loadProfilePage();

        return () => {
            isCancelled = true;

            const currentAvatarObjectUrl = avatarObjectUrlRef.current;

            if (currentAvatarObjectUrl) {
                URL.revokeObjectURL(currentAvatarObjectUrl);
                avatarObjectUrlRef.current = null;
            }
        };
    }, [currentUserStore, fileRepository, profileRepository, showToast, t]);

    if (isLoading) {
        return (
            <section className={styles.profilePage} aria-busy="true">
                <h1 className={styles.profilePage__title}>{t('title')}</h1>

                <ProfilePageSkeleton />
            </section>
        );
    }

    if (!pageState) {
        return (
            <section className={styles.profilePage}>
                <h1 className={styles.profilePage__title}>{t('title')}</h1>
                <p className={styles.profilePage__message}>{t('loadError')}</p>
            </section>
        );
    }

    return (
        <section className={styles.profilePage}>
            <h1 className={styles.profilePage__title}>{t('title')}</h1>

            <h2
                className={`${styles.profilePage__fullName} ${styles['profilePage__fullName--mobile']}`}
            >
                {formatProfileFullName(pageState.profile)}
            </h2>

            <div className={styles.profilePage__layout}>
                <ProfileSummaryColumn
                    avatarSrc={pageState.avatarSrc}
                    profile={pageState.profile}
                    onAvatarFileSelect={updateAvatar.handleAvatarFileSelect}
                />

                <div className={styles.profilePage__main}>
                    <h2
                        className={`${styles.profilePage__fullName} ${styles['profilePage__fullName--desktop']}`}
                    >
                        {formatProfileFullName(pageState.profile)}
                    </h2>

                    <ProfileDetailsPanel
                        activeTab={activeTab}
                        employee={pageState.employee}
                        student={pageState.student}
                        onTabChange={setActiveTab}
                    />
                </div>
            </div>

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
