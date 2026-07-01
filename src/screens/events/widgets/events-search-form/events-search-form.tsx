'use client';

import { useState } from 'react';

import { Button } from '@/ui/button';
import { DatePicker, type DatePickerLocale } from '@/ui/date-picker';
import { TextField } from '@/ui/text-field';

import styles from './events-search-form.module.scss';

type EventsSearchFormProps = {
    calendarLabel: string;
    clearDateLabel: string;
    dateLabel: string;
    datePickerLocale: DatePickerLocale;
    datePlaceholder: string;
    initialDate: string;
    initialName: string;
    nameLabel: string;
    searchLabel: string;
    title: string;
    onSubmit: (values: { eventDate: string; name: string }) => void;
};

export function EventsSearchForm({
    calendarLabel,
    clearDateLabel,
    dateLabel,
    datePickerLocale,
    datePlaceholder,
    initialDate,
    initialName,
    nameLabel,
    searchLabel,
    title,
    onSubmit,
}: EventsSearchFormProps) {
    const [name, setName] = useState(initialName);
    const [eventDate, setEventDate] = useState(initialDate);

    const handleSubmit: React.ComponentProps<'form'>['onSubmit'] = (event) => {
        event.preventDefault();

        onSubmit({
            name,
            eventDate,
        });
    };

    return (
        <section className={styles.eventsSearchForm}>
            <h2 className={styles.eventsSearchForm__title}>{title}</h2>

            <form className={styles.eventsSearchForm__form} onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    className={styles.eventsSearchForm__nameField}
                    label={nameLabel}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <Button className={styles.eventsSearchForm__button} type="submit">
                    {searchLabel}
                </Button>

                <DatePicker
                    calendarLabel={calendarLabel}
                    className={styles.eventsSearchForm__dateField}
                    clearLabel={clearDateLabel}
                    label={dateLabel}
                    locale={datePickerLocale}
                    placeholder={datePlaceholder}
                    value={eventDate}
                    onChange={setEventDate}
                />
            </form>
        </section>
    );
}
