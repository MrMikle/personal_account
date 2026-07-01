'use client';

import { type FormEvent, useState } from 'react';

import { DatePicker, type DatePickerLocale } from '@/ui/date-picker';
import { Select, type SelectOption } from '@/ui/select';
import { TextField } from '@/ui/text-field';

import type { AdminEventsFilterValues } from '../../model/admin-events-page.types';

import styles from './admin-events-filter-panel.module.scss';

type AdminEventsFilterPanelLabels = {
    eventDate: string;
    eventDatePlaceholder: string;
    eventFormat: string;
    eventName: string;
    eventType: string;
    filters: string;
    search: string;
    status: string;
    title: string;
};

type AdminEventsFilterPanelProps = {
    calendarLabel: string;
    clearDateLabel: string;
    datePickerLocale: DatePickerLocale;
    filters: AdminEventsFilterValues;
    labels: AdminEventsFilterPanelLabels;
    options: {
        eventFormats: SelectOption[];
        eventTypes: SelectOption[];
        statuses: SelectOption[];
    };
    onSubmit: (filters: AdminEventsFilterValues) => void;
};

function hasExpandedFilterValues(filters: AdminEventsFilterValues) {
    return Boolean(filters.status || filters.eventType || filters.eventFormat || filters.eventDate);
}

export function AdminEventsFilterPanel({
    calendarLabel,
    clearDateLabel,
    datePickerLocale,
    filters,
    labels,
    options,
    onSubmit,
}: AdminEventsFilterPanelProps) {
    const [name, setName] = useState(filters.name);
    const [status, setStatus] = useState(filters.status);
    const [eventType, setEventType] = useState(filters.eventType);
    const [eventFormat, setEventFormat] = useState(filters.eventFormat);
    const [eventDate, setEventDate] = useState(filters.eventDate);
    const [isExpanded, setIsExpanded] = useState(() => hasExpandedFilterValues(filters));

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        onSubmit({
            eventDate,
            eventFormat,
            eventType,
            name,
            status,
        });
    }

    return (
        <section className={styles.adminEventsFilterPanel}>
            <div className={styles.adminEventsFilterPanel__header}>
                <h3 className={styles.adminEventsFilterPanel__title}>{labels.title}</h3>

                <button
                    className={[
                        styles.adminEventsFilterPanel__toggle,
                        isExpanded ? styles['adminEventsFilterPanel__toggle--expanded'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                    type="button"
                    onClick={() => setIsExpanded((currentValue) => !currentValue)}
                >
                    <span>{labels.filters}</span>
                    <span
                        className={styles.adminEventsFilterPanel__toggleIcon}
                        aria-hidden="true"
                    />
                </button>
            </div>

            <form
                className={[
                    styles.adminEventsFilterPanel__form,
                    isExpanded ? styles['adminEventsFilterPanel__form--expanded'] : null,
                ]
                    .filter(Boolean)
                    .join(' ')}
                onSubmit={handleSubmit}
            >
                <div className={styles.adminEventsFilterPanel__searchRow}>
                    <TextField
                        fullWidth
                        className={styles.adminEventsFilterPanel__nameField}
                        label={labels.eventName}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />

                    <button className={styles.adminEventsFilterPanel__searchButton} type="submit">
                        {labels.search}
                    </button>
                </div>

                <div
                    aria-hidden={!isExpanded}
                    className={[
                        styles.adminEventsFilterPanel__filtersContainer,
                        isExpanded
                            ? styles['adminEventsFilterPanel__filtersContainer--expanded']
                            : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    <div className={styles.adminEventsFilterPanel__filters}>
                        <Select
                            fullWidth
                            className={styles.adminEventsFilterPanel__select}
                            label={labels.status}
                            options={options.statuses}
                            placeholder={labels.status}
                            value={status}
                            onChange={setStatus}
                        />

                        <Select
                            fullWidth
                            className={styles.adminEventsFilterPanel__select}
                            label={labels.eventType}
                            options={options.eventTypes}
                            placeholder={labels.eventType}
                            value={eventType}
                            onChange={setEventType}
                        />

                        <Select
                            fullWidth
                            className={styles.adminEventsFilterPanel__select}
                            label={labels.eventFormat}
                            options={options.eventFormats}
                            placeholder={labels.eventFormat}
                            value={eventFormat}
                            onChange={setEventFormat}
                        />

                        <DatePicker
                            calendarLabel={calendarLabel}
                            className={styles.adminEventsFilterPanel__dateField}
                            clearLabel={clearDateLabel}
                            label={labels.eventDate}
                            locale={datePickerLocale}
                            placeholder={labels.eventDatePlaceholder}
                            value={eventDate}
                            onChange={setEventDate}
                        />
                    </div>
                </div>
            </form>
        </section>
    );
}
