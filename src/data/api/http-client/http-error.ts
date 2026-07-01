export interface ApiErrorBody {
    Type?: string | null;
    type?: string | null;

    Title?: string | null;
    title?: string | null;

    Status?: number | null;
    status?: number | null;

    Detail?: string | null;
    detail?: string | null;

    Instance?: string | null;
    instance?: string | null;

    Errors?: Record<string, string[]>;
    errors?: Record<string, string[]>;
}

export interface HttpErrorDetails {
    url: string;
    status: number;
    statusText: string;
    body: unknown;
}

function isApiErrorBody(body: unknown): body is ApiErrorBody {
    return typeof body === 'object' && body !== null;
}

function getApiErrorType(body: unknown): string | undefined {
    if (!isApiErrorBody(body)) {
        return undefined;
    }

    return body.Type ?? body.type ?? undefined;
}

function getApiErrorTitle(body: unknown): string | undefined {
    if (!isApiErrorBody(body)) {
        return undefined;
    }

    return body.Title ?? body.title ?? undefined;
}

function getApiErrorStatus(body: unknown): number | undefined {
    if (!isApiErrorBody(body)) {
        return undefined;
    }

    return body.Status ?? body.status ?? undefined;
}

function getApiErrorDetail(body: unknown): string | undefined {
    if (!isApiErrorBody(body)) {
        return undefined;
    }

    return body.Detail ?? body.detail ?? undefined;
}

function getApiErrorInstance(body: unknown): string | undefined {
    if (!isApiErrorBody(body)) {
        return undefined;
    }

    return body.Instance ?? body.instance ?? undefined;
}

function getApiErrorErrors(body: unknown): Record<string, string[]> | undefined {
    if (!isApiErrorBody(body)) {
        return undefined;
    }

    return body.Errors ?? body.errors ?? undefined;
}

export class HttpError extends Error {
    public readonly url: string;
    public readonly status: number;
    public readonly statusText: string;
    public readonly body: unknown;

    public readonly type?: string;
    public readonly title?: string;
    public readonly detail?: string;
    public readonly instance?: string;
    public readonly apiStatus?: number;
    public readonly errors?: Record<string, string[]>;

    public constructor(details: HttpErrorDetails) {
        const type = getApiErrorType(details.body);
        const title = getApiErrorTitle(details.body);
        const detail = getApiErrorDetail(details.body);
        const instance = getApiErrorInstance(details.body);
        const apiStatus = getApiErrorStatus(details.body);
        const errors = getApiErrorErrors(details.body);

        super(detail ?? title ?? `HTTP error ${details.status}: ${details.statusText}`);

        this.name = 'HttpError';
        this.url = details.url;
        this.status = details.status;
        this.statusText = details.statusText;
        this.body = details.body;

        this.type = type;
        this.title = title;
        this.detail = detail;
        this.instance = instance;
        this.apiStatus = apiStatus;
        this.errors = errors;
    }
}
