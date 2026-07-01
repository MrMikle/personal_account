import type { UsefulServiceCategory } from '@/domain/useful-service';

import type { AdminUsefulServiceListItem } from '../../model/admin-useful-services-page.helpers';
import { AdminUsefulServiceCard } from '../../ui/admin-useful-service-card';

import styles from './admin-useful-services-list.module.scss';

type AdminUsefulServicesListLabels = {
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

type AdminUsefulServicesListProps = {
    categoryLabels: Record<UsefulServiceCategory, string>;
    deletingId: string | null;
    expandedIds: Set<string>;
    labels: AdminUsefulServicesListLabels;
    services: AdminUsefulServiceListItem[];
    onDelete: (service: AdminUsefulServiceListItem) => void;
    onEdit: (service: AdminUsefulServiceListItem) => void;
    onToggle: (serviceId: string) => void;
};

export function AdminUsefulServicesList({
    categoryLabels,
    deletingId,
    expandedIds,
    labels,
    services,
    onDelete,
    onEdit,
    onToggle,
}: AdminUsefulServicesListProps) {
    return (
        <div className={styles.adminUsefulServicesList}>
            {services.map((service) => (
                <AdminUsefulServiceCard
                    key={service.id}
                    categoryLabel={categoryLabels[service.category]}
                    isDeleting={deletingId === service.id}
                    isExpanded={expandedIds.has(service.id)}
                    labels={labels}
                    service={service}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    onToggle={onToggle}
                />
            ))}
        </div>
    );
}
