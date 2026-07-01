import { getPaginationItems } from './pagination.helpers';
import type { PaginationMeta } from './pagination.types';

import styles from './pagination.module.scss';

type PaginationProps = {
    meta: PaginationMeta;
    nextLabel: string;
    pageLabel: string;
    previousLabel: string;
    onPageChange: (page: number) => void;
};

export function Pagination({
    meta,
    nextLabel,
    pageLabel,
    previousLabel,
    onPageChange,
}: PaginationProps) {
    if (meta.pageCount <= 1) {
        return null;
    }

    const paginationItems = getPaginationItems(meta.pageNumber, meta.pageCount);

    return (
        <nav className={styles.pagination} aria-label={pageLabel}>
            <button
                aria-label={previousLabel}
                className={`${styles.pagination__arrow} ${styles['pagination__arrow--previous']}`}
                disabled={meta.isFirstPage}
                type="button"
                onClick={() => onPageChange(meta.pageNumber - 1)}
            >
                <span className={styles.pagination__arrowIcon} aria-hidden="true" />
            </button>

            <div className={styles.pagination__pages}>
                {paginationItems.map((item, index) => {
                    if (item === 'ellipsis') {
                        return (
                            <span key={`ellipsis-${index}`} className={styles.pagination__ellipsis}>
                                ...
                            </span>
                        );
                    }

                    const isActive = item === meta.pageNumber;

                    return (
                        <button
                            key={item}
                            aria-current={isActive ? 'page' : undefined}
                            className={[
                                styles.pagination__page,
                                isActive ? styles['pagination__page--active'] : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            type="button"
                            onClick={() => onPageChange(item)}
                        >
                            {item}
                        </button>
                    );
                })}
            </div>

            <button
                aria-label={nextLabel}
                className={`${styles.pagination__arrow} ${styles['pagination__arrow--next']}`}
                disabled={meta.isLastPage}
                type="button"
                onClick={() => onPageChange(meta.pageNumber + 1)}
            >
                <span className={styles.pagination__arrowIcon} aria-hidden="true" />
            </button>
        </nav>
    );
}
