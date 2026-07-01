import { redirect } from 'next/navigation';

import { hasAuthSession } from './_lib/auth-route-guards';

export default async function HomeRoute() {
    if (await hasAuthSession()) {
        redirect('/profile');
    }

    redirect('/login');
}
