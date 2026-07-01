export type HttpLikeError = Error & {
    name: 'HttpError';
    status: number;
    message: string;
};

export function isHttpLikeError(error: unknown): error is HttpLikeError {
    return (
        error instanceof Error &&
        error.name === 'HttpError' &&
        'status' in error &&
        typeof error.status === 'number'
    );
}

export function isHttpStatusError(error: unknown, status: number): error is HttpLikeError {
    return isHttpLikeError(error) && error.status === status;
}
