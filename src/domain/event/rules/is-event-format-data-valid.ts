import { EventFormat } from '../enums';

interface EventFormatData {
    format: EventFormat;
    link: string | null;
    addressName: string | null;
    latitude: number | null;
    longitude: number | null;
}

export function isEventFormatDataValid(eventFormatData: EventFormatData): boolean {
    if (eventFormatData.format === EventFormat.Online) {
        return Boolean(eventFormatData.link?.trim());
    }

    return Boolean(
        eventFormatData.addressName?.trim() &&
        eventFormatData.latitude !== null &&
        eventFormatData.longitude !== null,
    );
}
