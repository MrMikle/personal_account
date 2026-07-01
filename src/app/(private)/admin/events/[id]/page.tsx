import { AdminEventDetailsPage } from '@/screens/admin-event-details';

type AdminEventDetailsRouteProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AdminEventDetailsRoute({ params }: AdminEventDetailsRouteProps) {
    const { id } = await params;

    return <AdminEventDetailsPage eventId={id} />;
}
