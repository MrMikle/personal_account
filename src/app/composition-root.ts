import type { AuthGateway, AuthSessionStore } from '@/domain/auth';
import type { CertificateRepository } from '@/domain/certificate';
import type { EventRepository } from '@/domain/event';
import type { FileRepository } from '@/domain/file';
import type { CurrentUserStore, ProfileRepository } from '@/domain/profile';
import type { UsefulServiceRepository } from '@/domain/useful-service';
import type { UserRepository } from '@/domain/user';

import { AuthenticatedHttpClient } from '@/data/api';
import {
    ApiAuthGateway,
    ApiCertificateRepository,
    ApiEventRepository,
    ApiFileRepository,
    ApiProfileRepository,
    ApiUsefulServiceRepository,
    ApiUserRepository,
} from '@/data/repositories';
import { CookieAuthSessionStore, InMemoryCurrentUserStore } from '@/data/storage';

export type AppDependencies = {
    authGateway: AuthGateway;
    authSessionStore: AuthSessionStore;
    certificateRepository: CertificateRepository;
    currentUserStore: CurrentUserStore;
    eventRepository: EventRepository;
    fileRepository: FileRepository;
    profileRepository: ProfileRepository;
    usefulServiceRepository: UsefulServiceRepository;
    userRepository: UserRepository;
};

export function createClientDependencies(): AppDependencies {
    const authGateway = new ApiAuthGateway();
    const authSessionStore = new CookieAuthSessionStore();
    const currentUserStore = new InMemoryCurrentUserStore();
    const authenticatedHttpClient = new AuthenticatedHttpClient(authSessionStore, authGateway);

    return {
        authGateway,
        authSessionStore,
        certificateRepository: new ApiCertificateRepository(authenticatedHttpClient),
        currentUserStore,
        eventRepository: new ApiEventRepository(authenticatedHttpClient),
        fileRepository: new ApiFileRepository(authenticatedHttpClient),
        profileRepository: new ApiProfileRepository(authenticatedHttpClient),
        usefulServiceRepository: new ApiUsefulServiceRepository(authenticatedHttpClient),
        userRepository: new ApiUserRepository(authenticatedHttpClient),
    };
}
