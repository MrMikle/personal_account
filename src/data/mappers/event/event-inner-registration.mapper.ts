import type { EventInnerRegistrationData } from '@/domain/event';

import type { EventInnerRegisterDto } from '@/data/dto/event';

export function mapEventInnerRegistrationDataToEventInnerRegisterDto(
    eventInnerRegistrationData: EventInnerRegistrationData,
): EventInnerRegisterDto {
    return {
        eventId: eventInnerRegistrationData.eventId,
    };
}
