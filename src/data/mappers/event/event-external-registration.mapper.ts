import type { EventExternalRegistrationData } from '@/domain/event';

import type { EventExternalRegisterDto } from '@/data/dto/event';

export function mapEventExternalRegistrationDataToEventExternalRegisterDto(
    eventExternalRegistrationData: EventExternalRegistrationData,
): EventExternalRegisterDto {
    return {
        eventId: eventExternalRegistrationData.eventId,
        name: eventExternalRegistrationData.name,
        email: eventExternalRegistrationData.email,
        phone: eventExternalRegistrationData.phone,
        additionalInfo: eventExternalRegistrationData.additionalInfo,
    };
}
