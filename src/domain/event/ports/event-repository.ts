import type { PagedList } from '@/domain/common';

import type {
    AdminEventListParams,
    Event,
    EventCreateData,
    EventEditData,
    EventExternalRegistrationData,
    EventInnerRegistrationData,
    EventStatusChangeData,
    PublicEventListParams,
} from '../model';
import type { EventShort } from '../model';

export interface EventRepository {
    getPublicList(params: PublicEventListParams): Promise<PagedList<EventShort>>;
    getPublicAuthList(params: PublicEventListParams): Promise<PagedList<EventShort>>;
    getPublicById(id: string): Promise<Event>;
    isParticipant(id: string): Promise<boolean>;
    registerInner(registrationData: EventInnerRegistrationData): Promise<void>;
    registerExternal(registrationData: EventExternalRegistrationData): Promise<void>;

    getAdminList(params: AdminEventListParams): Promise<PagedList<EventShort>>;
    create(eventCreateData: EventCreateData): Promise<void>;
    update(eventEditData: EventEditData): Promise<void>;
    deleteById(id: string): Promise<void>;
    getAdminById(id: string): Promise<Event>;
    updateStatus(eventStatusChangeData: EventStatusChangeData): Promise<void>;
}
