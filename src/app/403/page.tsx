import { ErrorPage } from '@/widgets/error-page';

export default function ForbiddenRoute() {
    return <ErrorPage statusCode="403" />;
}
