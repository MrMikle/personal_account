'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { useDeleteAdminUsefulService } from '@/features/admin/admin-useful-services/delete-useful-service';
import { getSafeAdminUsefulServiceErrorMessage } from '@/features/admin/admin-useful-services/model';
import {
    type SaveAdminUsefulServiceValues,
    useSaveAdminUsefulService,
} from '@/features/admin/admin-useful-services/save-useful-service';

import { DeleteConfirmModal } from '@/ui/delete-confirm-modal';
import { Pagination } from '@/ui/pagination';

import type { PaginationMeta } from '@/domain/common';
import { UsefulServiceCategory } from '@/domain/useful-service';

import {
    ADMIN_USEFUL_SERVICE_CATEGORY_OPTIONS,
    ADMIN_USEFUL_SERVICES_PAGE_SIZE,
    type AdminUsefulServiceListItem,
    DEFAULT_ADMIN_USEFUL_SERVICES_PAGE,
    formatNullableText,
    getAdminUsefulServicesPathWithSearchParams,
    getPositiveIntegerSearchParam,
} from './model/admin-useful-services-page.helpers';
import { AdminUsefulServiceFormModal } from './widgets/admin-useful-service-form-modal';
import { AdminUsefulServicesList } from './widgets/admin-useful-services-list';
import { AdminUsefulServicesListSkeleton } from './widgets/admin-useful-services-list-skeleton';

import styles from './admin-useful-services-page.module.scss';

type ActiveModalState =
    | {
          mode: 'create';
          service: null;
      }
    | {
          mode: 'edit';
          service: AdminUsefulServiceListItem;
      };

const EMPTY_VALUE = '—';

export function AdminUsefulServicesPage() {
    const { fileRepository, usefulServiceRepository } = useDependencies();
    const { showToast } = useToast();

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const t = useTranslations('Admin');

    const page = getPositiveIntegerSearchParam(
        searchParams.get('page'),
        DEFAULT_ADMIN_USEFUL_SERVICES_PAGE,
    );
    const pageSize = getPositiveIntegerSearchParam(
        searchParams.get('pageSize'),
        ADMIN_USEFUL_SERVICES_PAGE_SIZE,
    );
    const pageKey = `${page}-${pageSize}`;

    const logoObjectUrlsRef = useRef<string[]>([]);
    const requestIdRef = useRef(0);

    const [services, setServices] = useState<AdminUsefulServiceListItem[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(null);
    const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
    const [activeModal, setActiveModal] = useState<ActiveModalState | null>(null);
    const [serviceToDelete, setServiceToDelete] = useState<AdminUsefulServiceListItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [loadedPageKey, setLoadedPageKey] = useState<string | null>(null);

    const isListLoading = isLoading || loadedPageKey !== pageKey;

    const categoryLabels: Record<UsefulServiceCategory, string> = {
        [UsefulServiceCategory.ForAll]: t('usefulServicesPage.categories.ForAll'),
        [UsefulServiceCategory.Students]: t('usefulServicesPage.categories.Students'),
        [UsefulServiceCategory.Employees]: t('usefulServicesPage.categories.Employees'),
    };

    const revokeLogoObjectUrls = useCallback(() => {
        logoObjectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
        logoObjectUrlsRef.current = [];
    }, []);

    const loadUsefulServices = useCallback(
        async (options?: { showLoading?: boolean }) => {
            const showLoading = options?.showLoading ?? true;
            const requestId = requestIdRef.current + 1;
            const nextLogoObjectUrls: string[] = [];

            requestIdRef.current = requestId;

            try {
                const usefulServicesList = await usefulServiceRepository.getList({
                    categories: ADMIN_USEFUL_SERVICE_CATEGORY_OPTIONS,
                    page,
                    pageSize,
                });

                const servicesWithLogos = await Promise.all(
                    usefulServicesList.results.map(async (service) => {
                        if (!service.logo) {
                            return {
                                ...service,
                                logoSrc: null,
                            };
                        }

                        try {
                            const logoBlob = await fileRepository.download(service.logo.id);
                            const logoSrc = URL.createObjectURL(logoBlob);

                            nextLogoObjectUrls.push(logoSrc);

                            return {
                                ...service,
                                logoSrc,
                            };
                        } catch {
                            return {
                                ...service,
                                logoSrc: null,
                            };
                        }
                    }),
                );

                if (requestIdRef.current !== requestId) {
                    nextLogoObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
                    return false;
                }

                revokeLogoObjectUrls();
                logoObjectUrlsRef.current = nextLogoObjectUrls;

                setServices(servicesWithLogos);
                setPaginationMeta(usefulServicesList.meta);
                setHasError(false);
                setLoadedPageKey(pageKey);

                return true;
            } catch (error) {
                nextLogoObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));

                if (requestIdRef.current !== requestId) {
                    return false;
                }

                setServices([]);
                setPaginationMeta(null);
                setHasError(true);
                setLoadedPageKey(pageKey);

                showToast({
                    type: 'error',
                    message: getSafeAdminUsefulServiceErrorMessage({
                        error,
                        fallback: t('usefulServicesPage.loadError'),
                        forbiddenFallback: t('usefulServicesPage.forbiddenError'),
                    }),
                });

                return false;
            } finally {
                if (showLoading && requestIdRef.current === requestId) {
                    setIsLoading(false);
                }
            }
        },
        [
            fileRepository,
            page,
            pageKey,
            pageSize,
            revokeLogoObjectUrls,
            showToast,
            t,
            usefulServiceRepository,
        ],
    );

    const saveUsefulService = useSaveAdminUsefulService();
    const deleteUsefulService = useDeleteAdminUsefulService();

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadUsefulServices();
        }, 0);

        return () => {
            window.clearTimeout(timeoutId);
            requestIdRef.current += 1;
            revokeLogoObjectUrls();
        };
    }, [loadUsefulServices, revokeLogoObjectUrls]);

    function handlePageChange(nextPage: number) {
        router.push(
            getAdminUsefulServicesPathWithSearchParams({
                pathname,
                searchParams,
                page: nextPage,
                pageSize,
            }),
        );
    }

    function handleToggleService(serviceId: string) {
        setExpandedIds((currentExpandedIds) => {
            const nextExpandedIds = new Set(currentExpandedIds);

            if (nextExpandedIds.has(serviceId)) {
                nextExpandedIds.delete(serviceId);
            } else {
                nextExpandedIds.add(serviceId);
            }

            return nextExpandedIds;
        });
    }

    async function handleConfirmDeleteService() {
        if (!serviceToDelete) {
            return;
        }

        const isDeleted = await deleteUsefulService.deleteUsefulService(serviceToDelete.id);

        if (!isDeleted) {
            return;
        }

        setServiceToDelete(null);

        if (services.length === 1 && page > DEFAULT_ADMIN_USEFUL_SERVICES_PAGE) {
            router.push(
                getAdminUsefulServicesPathWithSearchParams({
                    pathname,
                    searchParams,
                    page: page - 1,
                    pageSize,
                }),
            );

            return;
        }

        await loadUsefulServices({ showLoading: false });
    }

    async function handleModalSubmit(values: SaveAdminUsefulServiceValues) {
        if (!activeModal) {
            return;
        }

        const isSaved = await saveUsefulService.saveUsefulService({
            mode: activeModal.mode,
            usefulServiceId: activeModal.mode === 'edit' ? activeModal.service.id : undefined,
            values,
        });

        if (!isSaved) {
            return;
        }

        setActiveModal(null);
        await loadUsefulServices({ showLoading: false });
    }

    return (
        <section className={styles.adminUsefulServicesPage}>
            <header className={styles.adminUsefulServicesPage__header}>
                <h1 className={styles.adminUsefulServicesPage__title}>{t('title')}</h1>

                <nav
                    className={styles.adminUsefulServicesPage__breadcrumbs}
                    aria-label="Breadcrumb"
                >
                    <Link className={styles.adminUsefulServicesPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.adminUsefulServicesPage__breadcrumbSeparator}>/</span>

                    <Link className={styles.adminUsefulServicesPage__breadcrumbLink} href="/admin">
                        {t('title')}
                    </Link>

                    <span className={styles.adminUsefulServicesPage__breadcrumbSeparator}>/</span>

                    <span
                        aria-current="page"
                        className={styles.adminUsefulServicesPage__breadcrumbCurrent}
                    >
                        {t('usefulServicesPage.title')}
                    </span>
                </nav>

                <h2 className={styles.adminUsefulServicesPage__subtitle}>
                    {t('usefulServicesPage.title')}
                </h2>
            </header>

            <button
                className={styles.adminUsefulServicesPage__addButton}
                type="button"
                onClick={() =>
                    setActiveModal({
                        mode: 'create',
                        service: null,
                    })
                }
            >
                <span>{t('usefulServicesPage.addService')}</span>
                <span className={styles.adminUsefulServicesPage__addIcon} aria-hidden="true" />
            </button>

            {isListLoading && <AdminUsefulServicesListSkeleton />}

            {!isListLoading && hasError && (
                <p className={styles.adminUsefulServicesPage__message}>
                    {t('usefulServicesPage.loadError')}
                </p>
            )}

            {!isListLoading && !hasError && services.length === 0 && (
                <p className={styles.adminUsefulServicesPage__message}>
                    {t('usefulServicesPage.empty')}
                </p>
            )}

            {!isListLoading && !hasError && services.length > 0 && (
                <>
                    <AdminUsefulServicesList
                        categoryLabels={categoryLabels}
                        deletingId={deleteUsefulService.deletingId}
                        expandedIds={expandedIds}
                        labels={{
                            category: t('usefulServicesPage.category'),
                            collapse: t('usefulServicesPage.collapse'),
                            delete: t('usefulServicesPage.delete'),
                            description: t('usefulServicesPage.description'),
                            edit: t('usefulServicesPage.edit'),
                            emptyValue: EMPTY_VALUE,
                            expand: t('usefulServicesPage.expand'),
                            link: t('usefulServicesPage.link'),
                            termsOfDistribution: t('usefulServicesPage.termsOfDistribution'),
                        }}
                        services={services}
                        onDelete={setServiceToDelete}
                        onEdit={(service) =>
                            setActiveModal({
                                mode: 'edit',
                                service,
                            })
                        }
                        onToggle={handleToggleService}
                    />

                    {paginationMeta && (
                        <Pagination
                            meta={paginationMeta}
                            nextLabel={t('usefulServicesPage.nextPage')}
                            pageLabel={t('usefulServicesPage.pagination')}
                            previousLabel={t('usefulServicesPage.previousPage')}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}

            {serviceToDelete && (
                <DeleteConfirmModal
                    isDeleting={deleteUsefulService.deletingId === serviceToDelete.id}
                    labels={{
                        cancel: t('usefulServicesPage.deleteConfirm.cancel'),
                        close: t('usefulServicesPage.deleteConfirm.close'),
                        confirm: t('usefulServicesPage.deleteConfirm.confirm'),
                        description: t('usefulServicesPage.deleteConfirm.description'),
                    }}
                    itemTitle={formatNullableText(serviceToDelete.title, EMPTY_VALUE)}
                    title={t('usefulServicesPage.deleteConfirm.title')}
                    onClose={() => setServiceToDelete(null)}
                    onConfirm={handleConfirmDeleteService}
                />
            )}

            {activeModal && (
                <AdminUsefulServiceFormModal
                    categoryLabels={categoryLabels}
                    initialService={activeModal.service}
                    isSubmitting={saveUsefulService.isSaving}
                    labels={{
                        cancel: t('usefulServicesPage.form.cancel'),
                        category: t('usefulServicesPage.form.category'),
                        categoryRequired: t('usefulServicesPage.form.categoryRequired'),
                        close: t('usefulServicesPage.form.close'),
                        description: t('usefulServicesPage.form.description'),
                        descriptionRequired: t('usefulServicesPage.form.descriptionRequired'),
                        link: t('usefulServicesPage.form.link'),
                        linkRequired: t('usefulServicesPage.form.linkRequired'),
                        logo: t('usefulServicesPage.form.logo'),
                        removeLogo: t('usefulServicesPage.form.removeLogo'),
                        save: t('usefulServicesPage.form.save'),
                        termsOfDistribution: t('usefulServicesPage.form.termsOfDistribution'),
                        termsOfDistributionRequired: t(
                            'usefulServicesPage.form.termsOfDistributionRequired',
                        ),
                        title: t('usefulServicesPage.form.title'),
                        titleRequired: t('usefulServicesPage.form.titleRequired'),
                        uploadLogo: t('usefulServicesPage.form.uploadLogo'),
                    }}
                    title={
                        activeModal.mode === 'edit'
                            ? t('usefulServicesPage.form.editTitle')
                            : t('usefulServicesPage.form.createTitle')
                    }
                    onClose={() => setActiveModal(null)}
                    onSubmit={handleModalSubmit}
                />
            )}
        </section>
    );
}
