import { AdminUserDetailsPage } from '@/screens/admin-user-details';

type AdminUserDetailsRouteProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AdminUserDetailsRoute({ params }: AdminUserDetailsRouteProps) {
    const { id } = await params;

    return <AdminUserDetailsPage userId={id} />;
}
