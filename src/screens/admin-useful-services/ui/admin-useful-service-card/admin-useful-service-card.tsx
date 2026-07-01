import Image from 'next/image';

import {
    type AdminUsefulServiceListItem,
    formatNullableText,
} from '../../model/admin-useful-services-page.helpers';

import styles from './admin-useful-service-card.module.scss';

type AdminUsefulServiceCardLabels = {
    category: string;
    collapse: string;
    delete: string;
    description: string;
    edit: string;
    emptyValue: string;
    expand: string;
    link: string;
    termsOfDistribution: string;
};

type AdminUsefulServiceCardProps = {
    categoryLabel: string;
    isExpanded: boolean;
    isDeleting: boolean;
    labels: AdminUsefulServiceCardLabels;
    service: AdminUsefulServiceListItem;
    onDelete: (service: AdminUsefulServiceListItem) => void;
    onEdit: (service: AdminUsefulServiceListItem) => void;
    onToggle: (serviceId: string) => void;
};

export function AdminUsefulServiceCard({
    categoryLabel,
    isDeleting,
    isExpanded,
    labels,
    service,
    onDelete,
    onEdit,
    onToggle,
}: AdminUsefulServiceCardProps) {
    const title = formatNullableText(service.title, labels.emptyValue);
    const link = formatNullableText(service.link, labels.emptyValue);
    const description = formatNullableText(service.description, labels.emptyValue);
    const termsOfDistribution = formatNullableText(service.termsOfDistribution, labels.emptyValue);

    return (
        <article
            className={[
                styles.adminUsefulServiceCard,
                isExpanded ? styles['adminUsefulServiceCard--expanded'] : null,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <div className={styles.adminUsefulServiceCard__logo} aria-hidden="true">
                {service.logoSrc ? (
                    <Image
                        fill
                        unoptimized
                        alt=""
                        className={styles.adminUsefulServiceCard__logoImage}
                        sizes="240px"
                        src={service.logoSrc}
                    />
                ) : (
                    <span className={styles.adminUsefulServiceCard__logoPlaceholder} />
                )}
            </div>

            <div className={styles.adminUsefulServiceCard__content}>
                <h3 className={styles.adminUsefulServiceCard__title}>{title}</h3>

                <div className={styles.adminUsefulServiceCard__summary}>
                    <div className={styles.adminUsefulServiceCard__field}>
                        <p className={styles.adminUsefulServiceCard__label}>{labels.link}</p>
                        <p className={styles.adminUsefulServiceCard__value}>{link}</p>
                    </div>

                    <div className={styles.adminUsefulServiceCard__field}>
                        <p className={styles.adminUsefulServiceCard__label}>{labels.category}</p>
                        <p className={styles.adminUsefulServiceCard__value}>{categoryLabel}</p>
                    </div>
                </div>

                <div
                    className={[
                        styles.adminUsefulServiceCard__details,
                        isExpanded ? styles['adminUsefulServiceCard__details--expanded'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                    aria-hidden={!isExpanded}
                >
                    <div className={styles.adminUsefulServiceCard__detailsInner}>
                        <div className={styles.adminUsefulServiceCard__field}>
                            <p className={styles.adminUsefulServiceCard__label}>
                                {labels.description}
                            </p>
                            <p className={styles.adminUsefulServiceCard__value}>{description}</p>
                        </div>

                        <div className={styles.adminUsefulServiceCard__field}>
                            <p className={styles.adminUsefulServiceCard__label}>
                                {labels.termsOfDistribution}
                            </p>
                            <p className={styles.adminUsefulServiceCard__value}>
                                {termsOfDistribution}
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    aria-label={isExpanded ? labels.collapse : labels.expand}
                    className={styles.adminUsefulServiceCard__toggle}
                    type="button"
                    onClick={() => onToggle(service.id)}
                >
                    <span
                        className={[
                            styles.adminUsefulServiceCard__toggleIcon,
                            isExpanded
                                ? styles['adminUsefulServiceCard__toggleIcon--expanded']
                                : null,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        aria-hidden="true"
                    />
                </button>
            </div>

            <div className={styles.adminUsefulServiceCard__actions}>
                <button
                    aria-label={labels.edit}
                    className={styles.adminUsefulServiceCard__actionButton}
                    disabled={isDeleting}
                    type="button"
                    onClick={() => onEdit(service)}
                >
                    <span
                        className={[
                            styles.adminUsefulServiceCard__actionIcon,
                            styles['adminUsefulServiceCard__actionIcon--edit'],
                        ].join(' ')}
                        aria-hidden="true"
                    />
                </button>

                <button
                    aria-label={labels.delete}
                    className={styles.adminUsefulServiceCard__actionButton}
                    disabled={isDeleting}
                    type="button"
                    onClick={() => onDelete(service)}
                >
                    <span
                        className={[
                            styles.adminUsefulServiceCard__actionIcon,
                            styles['adminUsefulServiceCard__actionIcon--delete'],
                        ].join(' ')}
                        aria-hidden="true"
                    />
                </button>
            </div>
        </article>
    );
}
