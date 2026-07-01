'use client';

import { useState } from 'react';
import Image from 'next/image';

import { sanitizeHtml } from '@/utils/html/sanitize-html';

import styles from './event-description-section.module.scss';

type EventDescriptionSectionProps = {
    description: string;
    pictureSrc: string | null;
    title: string;
};

export function EventDescriptionSection({
    description,
    pictureSrc,
    title,
}: EventDescriptionSectionProps) {
    const [isDescriptionOpen, setIsDescriptionOpen] = useState(true);

    return (
        <>
            <section className={styles.eventDescriptionSection__descriptionSection}>
                <button
                    aria-expanded={isDescriptionOpen}
                    className={styles.eventDescriptionSection__descriptionHeader}
                    type="button"
                    onClick={() => setIsDescriptionOpen((currentValue) => !currentValue)}
                >
                    <h3 className={styles.eventDescriptionSection__descriptionTitle}>{title}</h3>

                    <span
                        className={[
                            styles.eventDescriptionSection__descriptionChevron,
                            isDescriptionOpen
                                ? styles['eventDescriptionSection__descriptionChevron--open']
                                : null,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        aria-hidden="true"
                    />
                </button>

                <div
                    className={[
                        styles.eventDescriptionSection__descriptionContent,
                        isDescriptionOpen
                            ? styles['eventDescriptionSection__descriptionContent--open']
                            : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    <div className={styles.eventDescriptionSection__descriptionContentInner}>
                        <div
                            className={styles.eventDescriptionSection__description}
                            dangerouslySetInnerHTML={{ __html: sanitizeHtml(description) }}
                        />
                    </div>
                </div>
            </section>

            <div className={styles.eventDescriptionSection__picture} aria-hidden="true">
                {pictureSrc ? (
                    <Image
                        fill
                        unoptimized
                        alt=""
                        className={styles.eventDescriptionSection__pictureImage}
                        sizes="100vw"
                        src={pictureSrc}
                    />
                ) : (
                    <span className={styles.eventDescriptionSection__picturePlaceholder} />
                )}
            </div>
        </>
    );
}
