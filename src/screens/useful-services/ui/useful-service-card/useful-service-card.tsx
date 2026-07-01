import Image from 'next/image';

import { formatNullableText } from '../../model/useful-services-page.helpers';
import type { UsefulServiceListItem } from '../../model/useful-services-page.types';

import styles from './useful-service-card.module.scss';

type UsefulServiceCardProps = {
    emptyValue: string;
    openSiteLabel: string;
    service: UsefulServiceListItem;
    termsLabel: string;
};

export function UsefulServiceCard({
    emptyValue,
    openSiteLabel,
    service,
    termsLabel,
}: UsefulServiceCardProps) {
    return (
        <article className={styles.usefulServiceCard}>
            <h2 className={styles.usefulServiceCard__title}>
                {formatNullableText(service.title, emptyValue)}
            </h2>

            <div className={styles.usefulServiceCard__logo} aria-hidden="true">
                {service.logoSrc ? (
                    <Image
                        fill
                        unoptimized
                        alt=""
                        className={styles.usefulServiceCard__logoImage}
                        sizes="240px"
                        src={service.logoSrc}
                    />
                ) : (
                    <span className={styles.usefulServiceCard__logoPlaceholder} />
                )}
            </div>

            <div className={styles.usefulServiceCard__content}>
                <p className={styles.usefulServiceCard__description}>
                    {formatNullableText(service.description, emptyValue)}
                </p>

                <div className={styles.usefulServiceCard__terms}>
                    <p className={styles.usefulServiceCard__termsTitle}>{termsLabel}</p>

                    <p className={styles.usefulServiceCard__termsText}>
                        {formatNullableText(service.termsOfDistribution, emptyValue)}
                    </p>
                </div>
            </div>

            <a
                className={styles.usefulServiceCard__link}
                href={service.link ?? '#'}
                rel="noreferrer"
                target="_blank"
            >
                <span>{openSiteLabel}</span>
                <span className={styles.usefulServiceCard__linkIcon} aria-hidden="true" />
            </a>
        </article>
    );
}
