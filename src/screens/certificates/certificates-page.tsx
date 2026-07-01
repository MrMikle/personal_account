'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { OrderCertificateForm } from '@/features/certificates/order-certificate';

import { type Certificate, CertificateUserType } from '@/domain/certificate';
import type { Employee, Student } from '@/domain/profile';

import {
    formatNullableText,
    getCertificateOwnerId,
    getCertificateUserTypes,
    getEducationEntryTitle,
    getEmployeePostTitle,
} from './model/certificates-page.helpers';
import type { CertificateEntityTabItem, CertificateOwner } from './model/certificates-page.types';
import { CertificateEntityTabs } from './widgets/certificate-entity-tabs';
import { CertificateList } from './widgets/certificate-list';
import { CertificateOwnerDetails } from './widgets/certificate-owner-details';
import { CertificateUserTypeSwitcher } from './widgets/certificate-user-type-switcher';
import { CertificatesCardSkeleton } from './widgets/certificates-card-skeleton';

import styles from './certificates-page.module.scss';

function getCertificatesOwnerKey(userType: CertificateUserType, ownerId: string) {
    return `${userType}-${ownerId}`;
}

export function CertificatesPage() {
    const { certificateRepository, currentUserStore, profileRepository } = useDependencies();
    const { showToast } = useToast();
    const t = useTranslations('Certificates');

    const [availableUserTypes, setAvailableUserTypes] = useState<CertificateUserType[]>([]);
    const [activeUserType, setActiveUserType] = useState<CertificateUserType | null>(null);

    const [student, setStudent] = useState<Student | null>(null);
    const [employee, setEmployee] = useState<Employee | null>(null);

    const [selectedEducationEntryId, setSelectedEducationEntryId] = useState<string | null>(null);
    const [selectedEmployeePostId, setSelectedEmployeePostId] = useState<string | null>(null);

    const [certificates, setCertificates] = useState<Certificate[]>([]);
    const [certificatesOwnerKey, setCertificatesOwnerKey] = useState<string | null>(null);

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [isOwnerLoading, setIsOwnerLoading] = useState(false);
    const [isCertificatesLoading, setIsCertificatesLoading] = useState(false);

    const resolvedEducationEntryId =
        selectedEducationEntryId ?? student?.educationEntries[0]?.id ?? null;

    const resolvedEmployeePostId = selectedEmployeePostId ?? employee?.posts[0]?.id ?? null;

    const activeOwner = useMemo<CertificateOwner | null>(() => {
        if (activeUserType === CertificateUserType.Student) {
            const educationEntry = student?.educationEntries.find(
                (entry) => entry.id === resolvedEducationEntryId,
            );

            return educationEntry
                ? {
                      type: CertificateUserType.Student,
                      data: educationEntry,
                  }
                : null;
        }

        if (activeUserType === CertificateUserType.Employee) {
            const post = employee?.posts.find(
                (employeePost) => employeePost.id === resolvedEmployeePostId,
            );

            return post
                ? {
                      type: CertificateUserType.Employee,
                      data: post,
                  }
                : null;
        }

        return null;
    }, [activeUserType, employee, resolvedEducationEntryId, resolvedEmployeePostId, student]);

    const ownerId = getCertificateOwnerId(activeOwner);

    const activeOwnerKey = activeOwner
        ? getCertificatesOwnerKey(activeOwner.type, activeOwner.data.id)
        : null;

    const isCertificatesPending =
        activeOwnerKey !== null && certificatesOwnerKey !== activeOwnerKey;

    const entityTabs = useMemo<CertificateEntityTabItem[]>(() => {
        if (activeUserType === CertificateUserType.Student) {
            return (
                student?.educationEntries.map((educationEntry) => ({
                    id: educationEntry.id,
                    title: getEducationEntryTitle(educationEntry),
                    meta: [
                        t('educationLevelValue', {
                            value: formatNullableText(educationEntry.educationLevel.name),
                        }),
                        t('educationStatusValue', {
                            value: formatNullableText(educationEntry.educationStatus.name),
                        }),
                    ],
                })) ?? []
            );
        }

        if (activeUserType === CertificateUserType.Employee) {
            return (
                employee?.posts.map((post) => ({
                    id: post.id,
                    title: getEmployeePostTitle(post),
                    meta: [t(`employmentTypes.${post.employmentType}`)],
                })) ?? []
            );
        }

        return [];
    }, [activeUserType, employee, student, t]);

    useEffect(() => {
        let isCancelled = false;

        async function loadUserTypes() {
            try {
                setIsPageLoading(true);

                const currentUser = await currentUserStore.getOrLoadCurrentUser(() =>
                    profileRepository.getProfile(),
                );

                const certificateUserTypes = getCertificateUserTypes(currentUser.userTypes);

                if (!isCancelled) {
                    setAvailableUserTypes(certificateUserTypes);
                    setActiveUserType(certificateUserTypes[0] ?? null);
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
                    setIsPageLoading(false);
                }
            }
        }

        void loadUserTypes();

        return () => {
            isCancelled = true;
        };
    }, [currentUserStore, profileRepository, showToast, t]);

    useEffect(() => {
        if (!activeUserType) {
            return undefined;
        }

        if (activeUserType === CertificateUserType.Student && student) {
            return undefined;
        }

        if (activeUserType === CertificateUserType.Employee && employee) {
            return undefined;
        }

        let isCancelled = false;

        async function loadOwnerData() {
            try {
                setIsOwnerLoading(true);

                if (activeUserType === CertificateUserType.Student) {
                    const studentProfile = await profileRepository.getStudentProfile();

                    if (!isCancelled) {
                        setStudent(studentProfile);
                    }

                    return;
                }

                const employeeProfile = await profileRepository.getEmployeeProfile();

                if (!isCancelled) {
                    setEmployee(employeeProfile);
                }
            } catch {
                if (!isCancelled) {
                    showToast({
                        type: 'error',
                        message: t('ownerLoadError'),
                    });
                }
            } finally {
                if (!isCancelled) {
                    setIsOwnerLoading(false);
                }
            }
        }

        void loadOwnerData();

        return () => {
            isCancelled = true;
        };
    }, [activeUserType, employee, profileRepository, showToast, student, t]);

    useEffect(() => {
        if (!activeUserType || !ownerId) {
            return undefined;
        }

        const certificateUserType = activeUserType;
        const certificateOwnerId = ownerId;
        const certificateOwnerKey = getCertificatesOwnerKey(
            certificateUserType,
            certificateOwnerId,
        );

        let isCancelled = false;

        async function loadCertificates() {
            try {
                setIsCertificatesLoading(true);

                const loadedCertificates = await certificateRepository.getByOwner({
                    userType: certificateUserType,
                    ownerId: certificateOwnerId,
                });

                if (!isCancelled) {
                    setCertificates(loadedCertificates);
                    setCertificatesOwnerKey(certificateOwnerKey);
                }
            } catch {
                if (!isCancelled) {
                    setCertificates([]);
                    setCertificatesOwnerKey(certificateOwnerKey);

                    showToast({
                        type: 'error',
                        message: t('certificatesLoadError'),
                    });
                }
            } finally {
                if (!isCancelled) {
                    setIsCertificatesLoading(false);
                }
            }
        }

        void loadCertificates();

        return () => {
            isCancelled = true;
        };
    }, [activeUserType, certificateRepository, ownerId, showToast, t]);

    function handleUserTypeChange(nextUserType: CertificateUserType) {
        if (nextUserType === activeUserType) {
            return;
        }

        setActiveUserType(nextUserType);
        setCertificates([]);
        setCertificatesOwnerKey(null);

        if (nextUserType === CertificateUserType.Student) {
            setSelectedEmployeePostId(null);
        } else {
            setSelectedEducationEntryId(null);
        }
    }

    async function reloadCertificates(userType: CertificateUserType, certificateOwnerId: string) {
        const loadedCertificates = await certificateRepository.getByOwner({
            userType,
            ownerId: certificateOwnerId,
        });

        setCertificates(loadedCertificates);
        setCertificatesOwnerKey(getCertificatesOwnerKey(userType, certificateOwnerId));
    }

    if (isPageLoading) {
        return (
            <section className={styles.certificatesPage} aria-busy="true">
                <h1 className={styles.certificatesPage__title}>{t('title')}</h1>
                <p className={styles.certificatesPage__message}>{t('loading')}</p>
            </section>
        );
    }

    const hasUserTypeSwitcher = availableUserTypes.length > 1;

    return (
        <section className={styles.certificatesPage}>
            <header className={styles.certificatesPage__header}>
                <h1 className={styles.certificatesPage__title}>{t('title')}</h1>

                <nav className={styles.certificatesPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.certificatesPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.certificatesPage__breadcrumbSeparator}>/</span>

                    <span
                        aria-current="page"
                        className={styles.certificatesPage__breadcrumbCurrent}
                    >
                        {t('title')}
                    </span>
                </nav>

                <h2 className={styles.certificatesPage__subtitle}>{t('orderTitle')}</h2>
            </header>

            <div
                className={[
                    styles.certificatesPage__content,
                    hasUserTypeSwitcher ? styles['certificatesPage__content--withSwitcher'] : null,
                ]
                    .filter(Boolean)
                    .join(' ')}
            >
                {hasUserTypeSwitcher && activeUserType && (
                    <CertificateUserTypeSwitcher
                        activeUserType={activeUserType}
                        userTypes={availableUserTypes}
                        onChange={handleUserTypeChange}
                    />
                )}

                <article className={styles.certificatesPage__card} aria-busy={isOwnerLoading}>
                    {isOwnerLoading && <CertificatesCardSkeleton />}

                    {!isOwnerLoading && entityTabs.length > 0 && (
                        <CertificateEntityTabs
                            activeId={
                                activeUserType === CertificateUserType.Student
                                    ? resolvedEducationEntryId
                                    : resolvedEmployeePostId
                            }
                            items={entityTabs}
                            onChange={(id) => {
                                setCertificates([]);
                                setCertificatesOwnerKey(null);

                                if (activeUserType === CertificateUserType.Student) {
                                    setSelectedEducationEntryId(id);
                                } else {
                                    setSelectedEmployeePostId(id);
                                }
                            }}
                        />
                    )}

                    {!isOwnerLoading && activeOwner && (
                        <>
                            <CertificateOwnerDetails owner={activeOwner} />

                            <OrderCertificateForm
                                key={`order-${activeOwner.type}-${activeOwner.data.id}`}
                                certificates={certificates}
                                ownerId={activeOwner.data.id}
                                userType={activeOwner.type}
                                onSuccess={() =>
                                    reloadCertificates(activeOwner.type, activeOwner.data.id)
                                }
                            />

                            <CertificateList
                                key={`${activeOwner.type}-${activeOwner.data.id}`}
                                certificates={certificates}
                                isLoading={isCertificatesLoading || isCertificatesPending}
                            />
                        </>
                    )}
                </article>
            </div>
        </section>
    );
}
