import { AdminEventFormPage } from '@/screens/admin-event-form';

type AdminEventEditRouteProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AdminEventEditRoute({ params }: AdminEventEditRouteProps) {
    const { id } = await params;

    return <AdminEventFormPage eventId={id} mode="edit" />;
}
