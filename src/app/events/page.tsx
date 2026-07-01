import { hasAuthSession } from '@/app/_lib/auth-route-guards';

import { PrivateLayout } from '@/widgets/private-layout';
import { PublicLayout } from '@/widgets/public-layout';

import { EventsPage } from '@/screens/events';

export default async function EventsRoute() {
    const isAuthenticated = await hasAuthSession();

    if (isAuthenticated) {
        return (
            <PrivateLayout>
                <EventsPage isAuthenticated />
            </PrivateLayout>
        );
    }

    return (
        <PublicLayout>
            <EventsPage isAuthenticated={false} />
        </PublicLayout>
    );
}
