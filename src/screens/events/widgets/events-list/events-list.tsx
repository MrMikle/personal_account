import type { EventListItem } from '../../model/events-page.types';
import { EventCard } from '../../ui/event-card';

import styles from './events-list.module.scss';

type EventsListProps = {
    emptyValue: string;
    events: EventListItem[];
};

export function EventsList({ emptyValue, events }: EventsListProps) {
    return (
        <div className={styles.eventsList}>
            {events.map((event) => (
                <EventCard key={event.id} emptyValue={emptyValue} event={event} />
            ))}
        </div>
    );
}
