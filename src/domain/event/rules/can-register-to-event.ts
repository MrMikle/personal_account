import type { Event } from '../model';

export function canRegisterToEvent(
    event: Pick<Event, 'isRegistrationRequired' | 'registrationLastDate'>,
    currentDate: Date = new Date(),
): boolean {
    if (!event.isRegistrationRequired) {
        return false;
    }

    if (!event.registrationLastDate) {
        return true;
    }

    const registrationLastDateTimestamp = new Date(event.registrationLastDate).getTime();

    if (Number.isNaN(registrationLastDateTimestamp)) {
        return false;
    }

    return registrationLastDateTimestamp >= currentDate.getTime();
}
