type HttpLikeError = Error & {
    name: 'HttpError';
    status?: number;
};

function isHttpLikeError(error: unknown): error is HttpLikeError {
    return error instanceof Error && error.name === 'HttpError';
}

export function getSafeAdminUsefulServiceErrorMessage({
    error,
    fallback,
    forbiddenFallback,
}: {
    error: unknown;
    fallback: string;
    forbiddenFallback: string;
}) {
    if (!isHttpLikeError(error)) {
        return fallback;
    }

    if (error.status === 403) {
        return forbiddenFallback;
    }

    return error.message || fallback;
}
