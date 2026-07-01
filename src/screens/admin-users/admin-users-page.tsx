'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { Pagination } from '@/ui/pagination';

import type { PaginationMeta } from '@/domain/common';
import type { ProfileShort } from '@/domain/user';

import {
    ADMIN_USERS_PAGE_SIZE,
    DEFAULT_ADMIN_USERS_PAGE,
    formatDate,
    getAdminUsersPathWithSearchParams,
    getFullName,
    getPositiveIntegerSearchParam,
    getSafeToastErrorMessage,
} from './model/admin-users-page.helpers';
import { AdminUserListItem } from './ui/admin-user-list-item';
import { AdminUsersAlphabetFilter } from './ui/admin-users-alphabet-filter';
import { AdminUsersListSkeleton } from './widgets/admin-users-list-skeleton';
import { AdminUsersSearch } from './widgets/admin-users-search';

import styles from './admin-users-page.module.scss';

const EMPTY_VALUE = '—';

export function AdminUsersPage() {
    const { userRepository } = useDependencies();
    const { showToast } = useToast();

    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const t = useTranslations('Admin');

    const page = getPositiveIntegerSearchParam(searchParams.get('page'), DEFAULT_ADMIN_USERS_PAGE);
    const name = searchParams.get('name') ?? '';
    const filterLastName = searchParams.get('filterLastName') ?? '';

    const [users, setUsers] = useState<ProfileShort[]>([]);
    const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(null);
    const [isAlphabetExpanded, setIsAlphabetExpanded] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    function handleSearch(searchValue: string) {
        router.push(
            getAdminUsersPathWithSearchParams({
                pathname,
                searchParams,
                name: searchValue,
                page: DEFAULT_ADMIN_USERS_PAGE,
            }),
        );
    }

    function handleAlphabetToggle() {
        setIsAlphabetExpanded((currentValue) => !currentValue);
    }

    function handleLetterClick(letter: string) {
        const nextLetter = filterLastName === letter ? '' : letter;

        router.push(
            getAdminUsersPathWithSearchParams({
                pathname,
                searchParams,
                filterLastName: nextLetter,
                page: DEFAULT_ADMIN_USERS_PAGE,
            }),
        );
    }

    function handlePageChange(nextPage: number) {
        router.push(
            getAdminUsersPathWithSearchParams({
                pathname,
                searchParams,
                page: nextPage,
            }),
        );
    }

    useEffect(() => {
        let isCancelled = false;

        async function loadUsers() {
            try {
                setIsLoading(true);
                setHasError(false);

                const usersList = await userRepository.getList({
                    name,
                    filterLastName,
                    page,
                    pageSize: ADMIN_USERS_PAGE_SIZE,
                });

                if (!isCancelled) {
                    setUsers(usersList.results);
                    setPaginationMeta(usersList.meta);
                }
            } catch (error) {
                if (!isCancelled) {
                    setUsers([]);
                    setPaginationMeta(null);
                    setHasError(true);

                    showToast({
                        type: 'error',
                        message: getSafeToastErrorMessage({
                            error,
                            fallback: t('usersPage.loadError'),
                            forbiddenFallback: t('usersPage.forbiddenError'),
                        }),
                    });
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        }

        void loadUsers();

        return () => {
            isCancelled = true;
        };
    }, [filterLastName, name, page, showToast, t, userRepository]);

    return (
        <section className={styles.adminUsersPage}>
            <header className={styles.adminUsersPage__header}>
                <h1 className={styles.adminUsersPage__title}>{t('title')}</h1>

                <nav className={styles.adminUsersPage__breadcrumbs} aria-label="Breadcrumb">
                    <Link className={styles.adminUsersPage__breadcrumbLink} href="/">
                        {t('home')}
                    </Link>

                    <span className={styles.adminUsersPage__breadcrumbSeparator}>/</span>

                    <Link className={styles.adminUsersPage__breadcrumbLink} href="/admin">
                        {t('title')}
                    </Link>

                    <span className={styles.adminUsersPage__breadcrumbSeparator}>/</span>

                    <span aria-current="page" className={styles.adminUsersPage__breadcrumbCurrent}>
                        {t('usersPage.title')}
                    </span>
                </nav>
            </header>

            <AdminUsersSearch
                key={name}
                initialValue={name}
                placeholder={t('usersPage.searchPlaceholder')}
                submitText={t('usersPage.searchButton')}
                onSubmit={handleSearch}
            />

            <AdminUsersAlphabetFilter
                activeLetter={filterLastName}
                isExpanded={isAlphabetExpanded}
                toggleLabel={t('usersPage.toggleAlphabet')}
                onLetterClick={handleLetterClick}
                onToggle={handleAlphabetToggle}
            />

            {isLoading && (
                <div className={styles.adminUsersPage__list} aria-busy="true">
                    <AdminUsersListSkeleton />
                </div>
            )}

            {!isLoading && hasError && (
                <p className={styles.adminUsersPage__message}>{t('usersPage.loadError')}</p>
            )}

            {!isLoading && !hasError && users.length === 0 && (
                <p className={styles.adminUsersPage__message}>{t('usersPage.empty')}</p>
            )}

            {!isLoading && !hasError && users.length > 0 && (
                <>
                    <div className={styles.adminUsersPage__list}>
                        {users.map((user) => (
                            <AdminUserListItem
                                key={user.id}
                                birthDate={formatDate(user.birthDate, locale, EMPTY_VALUE)}
                                birthDateLabel={t('usersPage.birthDateLabel')}
                                email={user.email ?? EMPTY_VALUE}
                                emailLabel={t('usersPage.emailLabel')}
                                fullName={getFullName(user, EMPTY_VALUE)}
                                href={`/admin/users/${user.id}`}
                            />
                        ))}
                    </div>

                    {paginationMeta && (
                        <Pagination
                            meta={paginationMeta}
                            nextLabel={t('usersPage.nextPage')}
                            pageLabel={t('usersPage.pagination')}
                            previousLabel={t('usersPage.previousPage')}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}
        </section>
    );
}
