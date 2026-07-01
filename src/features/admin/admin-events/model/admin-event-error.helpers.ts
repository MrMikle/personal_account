import { isHttpLikeError, isHttpStatusError } from '@/utils/errors';

export function getSafeAdminEventErrorMessage({
    error,
    fallback,
    forbiddenFallback,
}: {
    error: unknown;
    fallback: string;
    forbiddenFallback: string;
}) {
    if (isHttpStatusError(error, 403)) {
        return forbiddenFallback;
    }

    if (!isHttpLikeError(error)) {
        return fallback;
    }

    return error.message || fallback;
}
