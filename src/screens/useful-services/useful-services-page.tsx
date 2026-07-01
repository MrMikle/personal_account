'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { Pagination } from '@/ui/pagination';

import type { PaginationMeta } from '@/domain/common';
import { getUsefulServiceCategoriesByUserTypes } from '@/domain/useful-service';

import type { UsefulServiceListItem } from './model/useful-services-page.types';
import { UsefulServicesList } from './widgets/useful-services-list';
import { UsefulServicesPageSkeleton } from './widgets/useful-services-page-skeleton';

import styles from './useful-services-page.module.scss';

const DEFAULT_PAGE = 1;
const USEFUL_SERVICES_PAGE_SIZE = 3;

function getPositiveIntegerSearchParam(value: string | null, fallback: number) {
    const parsedValue = Number(value);

    if (!Number.isInteger(parsedValue) || parsedValue < 1) {
        return fallback;
    }

    return parsedValue;
}

export function UsefulServicesPage() {
    const { currentUserStore, fileRepository, profileRepository, usefulServiceRepository } =
        useDependencies();
    const { showToast } = useToast();

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const t = useTranslations('UsefulServices');

    const page = getPositiveIntegerSearchParam(searchParams.get('page'), DEFAULT_PAGE);
    const pageSize = getPositiveIntegerSearchParam(
        searchParams.get('pageSize'),
        USEFUL_SERVICES_PAGE_SIZE,
    );

    const [services, setServices] = useState<UsefulServiceListItem[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const handlePageChange = (nextPage: number) => {
        const nextSearchParams = new URLSearchParams(searchParams.toString());

        nextSearchParams.set('page', String(nextPage));
        nextSearchParams.set('pageSize', String(pageSize));

        router.push(`${pathname}?${nextSearchParams.toString()}`);
    };

    useEffect(() => {
        let isCancelled = false;
        const logoObjectUrls: string[] = [];

        async function loadUsefulServices() {
            try {
                setIsLoading(true);
                setHasError(false);

                const currentUser = await currentUserStore.getOrLoadCurrentUser(() =>
                    profileRepository.getProfile(),
                );

                const categories = getUsefulServiceCategoriesByUserTypes(currentUser.userTypes);

                const usefulServicesList = await usefulServiceRepository.getList({
                    categories,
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

                            logoObjectUrls.push(logoSrc);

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

                if (!isCancelled) {
                    setServices(servicesWithLogos);
                    setPaginationMeta(usefulServicesList.meta);
                }
            } catch {
                if (!isCancelled) {
                    setServices([]);
                    setPaginationMeta(null);
                    setHasError(true);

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

        void loadUsefulServices();

        return () => {
            isCancelled = true;
            logoObjectUrls.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
        };
    }, [
        currentUserStore,
        fileRepository,
        page,
        pageSize,
        profileRepository,
        showToast,
        t,
        usefulServiceRepository,
    ]);

    return (
        <section className={styles.usefulServicesPage}>
            <header className={styles.usefulServicesPage__header}>
                <h1 className={styles.usefulServicesPage__title}>{t('title')}</h1>

                <nav className={styles.usefulServicesPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.usefulServicesPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.usefulServicesPage__breadcrumbSeparator}>/</span>

                    <span className={styles.usefulServicesPage__breadcrumbCurrent}>
                        {t('title')}
                    </span>
                </nav>
            </header>

            {isLoading && <UsefulServicesPageSkeleton />}

            {!isLoading && hasError && (
                <p className={styles.usefulServicesPage__message}>{t('loadError')}</p>
            )}

            {!isLoading && !hasError && services.length === 0 && (
                <p className={styles.usefulServicesPage__message}>{t('empty')}</p>
            )}

            {!isLoading && !hasError && services.length > 0 && (
                <>
                    <UsefulServicesList
                        emptyValue="—"
                        openSiteLabel={t('openSite')}
                        services={services}
                        termsLabel={t('termsOfDistribution')}
                    />

                    {paginationMeta && (
                        <Pagination
                            meta={paginationMeta}
                            nextLabel={t('nextPage')}
                            pageLabel={t('page')}
                            previousLabel={t('previousPage')}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}
        </section>
    );
}
