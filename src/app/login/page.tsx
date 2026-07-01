import { redirectAuthorizedUser } from '../_lib/auth-route-guards';

import { LoginPage } from '@/screens/login';

export default async function LoginRoute() {
    await redirectAuthorizedUser();

    return <LoginPage />;
}
