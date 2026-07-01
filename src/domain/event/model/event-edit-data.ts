import type { EventCreateData } from './event-create-data';

export interface EventEditData extends EventCreateData {
    id: string;
}
