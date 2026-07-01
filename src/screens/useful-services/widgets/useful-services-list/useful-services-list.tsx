import type { UsefulServiceListItem } from '../../model/useful-services-page.types';
import { UsefulServiceCard } from '../../ui/useful-service-card';

import styles from './useful-services-list.module.scss';

type UsefulServicesListProps = {
    emptyValue: string;
    openSiteLabel: string;
    services: UsefulServiceListItem[];
    termsLabel: string;
};

export function UsefulServicesList({
    emptyValue,
    openSiteLabel,
    services,
    termsLabel,
}: UsefulServicesListProps) {
    return (
        <div className={styles.usefulServicesList}>
            {services.map((service) => (
                <UsefulServiceCard
                    key={service.id}
                    emptyValue={emptyValue}
                    openSiteLabel={openSiteLabel}
                    service={service}
                    termsLabel={termsLabel}
                />
            ))}
        </div>
    );
}
