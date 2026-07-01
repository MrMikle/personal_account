'use client';

import { ErrorPage } from '@/widgets/error-page';

export default function GlobalError() {
    return <ErrorPage statusCode="500" />;
}
