'use client';

import { useState } from 'react';

import { EventStatus } from '@/domain/event';

import styles from './admin-event-status-select.module.scss';

type AdminEventStatusSelectProps = {
    disabled?: boolean;
    labels: Record<EventStatus, string>;
    value: EventStatus;
    onChange: (status: EventStatus) => void;
};

const STATUS_OPTIONS = [
    EventStatus.Actual,
    EventStatus.Finished,
    EventStatus.Draft,
    EventStatus.Archive,
] as const;

function getStatusVariant(status: EventStatus) {
    if (status === EventStatus.Finished) {
        return 'finished';
    }

    if (status === EventStatus.Draft) {
        return 'draft';
    }

    if (status === EventStatus.Archive) {
        return 'archive';
    }

    return 'active';
}

export function AdminEventStatusSelect({
    disabled = false,
    labels,
    value,
    onChange,
}: AdminEventStatusSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const options = STATUS_OPTIONS.filter((status) => status !== value);
    const currentVariant = getStatusVariant(value);

    return (
        <div
            className={[
                styles.adminEventStatusSelect,
                isOpen ? styles['adminEventStatusSelect--open'] : null,
                disabled ? styles['adminEventStatusSelect--disabled'] : null,
            ]
                .filter(Boolean)
                .join(' ')}
            onBlur={(event) => {
                const nextTarget = event.relatedTarget;

                if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                    setIsOpen(false);
                }
            }}
        >
            <button
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                className={[
                    styles.adminEventStatusSelect__trigger,
                    styles[`adminEventStatusSelect__trigger--${currentVariant}`],
                ].join(' ')}
                disabled={disabled}
                type="button"
                onClick={() => setIsOpen((currentValue) => !currentValue)}
            >
                <span>{labels[value]}</span>
                <span className={styles.adminEventStatusSelect__chevron} aria-hidden="true" />
            </button>

            <div
                className={[
                    styles.adminEventStatusSelect__dropdown,
                    isOpen ? styles['adminEventStatusSelect__dropdown--open'] : null,
                ]
                    .filter(Boolean)
                    .join(' ')}
            >
                <div className={styles.adminEventStatusSelect__dropdownInner} role="listbox">
                    {options.map((status) => {
                        const variant = getStatusVariant(status);

                        return (
                            <button
                                key={status}
                                aria-selected={false}
                                className={[
                                    styles.adminEventStatusSelect__option,
                                    styles[`adminEventStatusSelect__option--${variant}`],
                                ].join(' ')}
                                role="option"
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    onChange(status);
                                }}
                            >
                                {labels[status]}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
