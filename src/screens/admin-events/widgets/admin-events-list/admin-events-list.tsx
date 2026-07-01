import type { AdminEventListItem } from '../../model/admin-events-page.types';
import { AdminEventCard } from '../../ui/admin-event-card';

import styles from './admin-events-list.module.scss';

type AdminEventsListLabels = {
    auditory: string;
    delete: string;
    edit: string;
    eventDates: string;
    eventFormat: string;
    eventType: string;
    endTime: string;
    startTime: string;
};

type AdminEventsListProps = {
    deletingId: string | null;
    emptyValue: string;
    events: AdminEventListItem[];
    labels: AdminEventsListLabels;
    onDelete: (event: AdminEventListItem) => void;
    onEdit: (event: AdminEventListItem) => void;
};

export function AdminEventsList({
    deletingId,
    emptyValue,
    events,
    labels,
    onDelete,
    onEdit,
}: AdminEventsListProps) {
    return (
        <div className={styles.adminEventsList}>
            {events.map((event) => (
                <AdminEventCard
                    key={event.id}
                    emptyValue={emptyValue}
                    event={event}
                    isDeleting={deletingId === event.id}
                    labels={labels}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
}
