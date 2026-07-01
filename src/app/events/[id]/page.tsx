import { hasAuthSession } from '@/app/_lib/auth-route-guards';

import { PrivateLayout } from '@/widgets/private-layout';
import { PublicLayout } from '@/widgets/public-layout';

import { EventDetailsPage } from '@/screens/event-details';

type EventDetailsRouteProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function EventDetailsRoute({ params }: EventDetailsRouteProps) {
    const { id } = await params;
    const isAuthenticated = await hasAuthSession();

    if (isAuthenticated) {
        return (
            <PrivateLayout>
                <EventDetailsPage eventId={id} isAuthenticated />
            </PrivateLayout>
        );
    }

    return (
        <PublicLayout>
            <EventDetailsPage eventId={id} isAuthenticated={false} />
        </PublicLayout>
    );
}
