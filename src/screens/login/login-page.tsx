import { AuthPageLayout } from '@/widgets/auth-page-layout';

import { LoginForm } from '@/features/auth/login-form';

export function LoginPage() {
    return (
        <AuthPageLayout>
            <LoginForm />
        </AuthPageLayout>
    );
}
