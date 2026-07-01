import { z } from 'zod';

import type { PagedList } from '@/domain/common';
import type {
    AdminEventListParams,
    Event,
    EventCreateData,
    EventEditData,
    EventExternalRegistrationData,
    EventInnerRegistrationData,
    EventShort,
    EventStatusChangeData,
    PublicEventListParams,
} from '@/domain/event';
import type { EventRepository } from '@/domain/event/ports';

import {
    API_ROUTES,
    type AuthenticatedHttpClient,
    createPathWithSearchParams,
    request,
} from '@/data/api';
import { eventDtoSchema, eventShortDtoPagedListSchema } from '@/data/dto/event';
import {
    mapAdminEventListParamsToSearchParams,
    mapEventCreateDataToEventCreateDto,
    mapEventDtoToEvent,
    mapEventEditDataToEventEditDto,
    mapEventExternalRegistrationDataToEventExternalRegisterDto,
    mapEventInnerRegistrationDataToEventInnerRegisterDto,
    mapEventShortDtoToEventShort,
    mapEventStatusChangeDataToEventEditStatusDto,
    mapPagedListDtoToPagedList,
    mapPublicEventListParamsToSearchParams,
} from '@/data/mappers';

const eventParticipationDtoSchema = z.object({
    isParticipating: z.boolean(),
});

export class ApiEventRepository implements EventRepository {
    public constructor(private readonly authenticatedHttpClient: AuthenticatedHttpClient) {}

    public async getPublicList(params: PublicEventListParams): Promise<PagedList<EventShort>> {
        const searchParams = mapPublicEventListParamsToSearchParams(params);
        const path = createPathWithSearchParams(API_ROUTES.events.getPublicList, searchParams);

        const response = await request<unknown>(path);
        const eventShortDtoPagedList = eventShortDtoPagedListSchema.parse(response);

        return mapPagedListDtoToPagedList(eventShortDtoPagedList, mapEventShortDtoToEventShort);
    }

    public async getPublicAuthList(params: PublicEventListParams): Promise<PagedList<EventShort>> {
        const searchParams = mapPublicEventListParamsToSearchParams(params);
        const path = createPathWithSearchParams(API_ROUTES.events.getPublicAuthList, searchParams);

        const response = await this.authenticatedHttpClient.request<unknown>(path);

        const eventShortDtoPagedList = eventShortDtoPagedListSchema.parse(response);

        return mapPagedListDtoToPagedList(eventShortDtoPagedList, mapEventShortDtoToEventShort);
    }

    public async getPublicById(id: string): Promise<Event> {
        const response = await request<unknown>(API_ROUTES.events.getPublicById(id));

        const eventDto = eventDtoSchema.parse(response);

        return mapEventDtoToEvent(eventDto);
    }

    public async isParticipant(id: string): Promise<boolean> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.events.isParticipant(id),
        );

        const eventParticipationDto = eventParticipationDtoSchema.parse(response);

        return eventParticipationDto.isParticipating;
    }

    public async registerInner(registrationData: EventInnerRegistrationData): Promise<void> {
        const eventInnerRegisterDto =
            mapEventInnerRegistrationDataToEventInnerRegisterDto(registrationData);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.events.registerInner, {
            method: 'POST',
            body: eventInnerRegisterDto,
        });
    }

    public async registerExternal(registrationData: EventExternalRegistrationData): Promise<void> {
        const eventExternalRegisterDto =
            mapEventExternalRegistrationDataToEventExternalRegisterDto(registrationData);

        await request<void>(API_ROUTES.events.registerExternal, {
            method: 'POST',
            body: eventExternalRegisterDto,
        });
    }

    public async getAdminList(params: AdminEventListParams): Promise<PagedList<EventShort>> {
        const searchParams = mapAdminEventListParamsToSearchParams(params);
        const path = createPathWithSearchParams(API_ROUTES.events.getAdminList, searchParams);

        const response = await this.authenticatedHttpClient.request<unknown>(path);

        const eventShortDtoPagedList = eventShortDtoPagedListSchema.parse(response);

        return mapPagedListDtoToPagedList(eventShortDtoPagedList, mapEventShortDtoToEventShort);
    }

    public async create(eventCreateData: EventCreateData): Promise<void> {
        const eventCreateDto = mapEventCreateDataToEventCreateDto(eventCreateData);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.events.create, {
            method: 'POST',
            body: eventCreateDto,
        });
    }

    public async update(eventEditData: EventEditData): Promise<void> {
        const eventEditDto = mapEventEditDataToEventEditDto(eventEditData);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.events.update, {
            method: 'PUT',
            body: eventEditDto,
        });
    }

    public async deleteById(id: string): Promise<void> {
        const searchParams = new URLSearchParams();

        searchParams.set('id', id);

        const path = createPathWithSearchParams(API_ROUTES.events.deleteById, searchParams);

        await this.authenticatedHttpClient.request<void>(path, { method: 'DELETE' });
    }

    public async getAdminById(id: string): Promise<Event> {
        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.events.getAdminById(id),
        );

        const eventDto = eventDtoSchema.parse(response);

        return mapEventDtoToEvent(eventDto);
    }

    public async updateStatus(eventStatusChangeData: EventStatusChangeData): Promise<void> {
        const eventEditStatusDto =
            mapEventStatusChangeDataToEventEditStatusDto(eventStatusChangeData);

        await this.authenticatedHttpClient.request<void>(API_ROUTES.events.updateStatus, {
            method: 'PUT',
            body: eventEditStatusDto,
        });
    }
}
