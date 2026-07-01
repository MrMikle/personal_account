import { getApiBaseUrl } from '@/config/env';

import { HttpError } from './http-error';
import type { HttpRequestOptions } from './request-options';

const JSON_CONTENT_TYPE = 'application/json';

function buildUrl(path: string): string {
    if (path.startsWith('http')) {
        return path;
    }

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;

    return `${getApiBaseUrl()}${normalizedPath}`;
}

function isFormData(body: unknown): body is FormData {
    return body instanceof FormData;
}

function isBodyAllowed(method: string): boolean {
    return method !== 'GET';
}

async function parseResponseBody(response: Response): Promise<unknown> {
    const text = await response.text();

    if (!text) {
        return undefined;
    }

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

function createRequestBody(body: unknown): BodyInit | undefined {
    if (body === undefined || body === null) {
        return undefined;
    }

    if (isFormData(body)) {
        return body;
    }

    if (
        typeof body === 'string' ||
        body instanceof Blob ||
        body instanceof ArrayBuffer ||
        body instanceof URLSearchParams
    ) {
        return body;
    }

    return JSON.stringify(body);
}

function createHeaders(options: HttpRequestOptions): Headers {
    const headers = new Headers(options.headers);

    headers.set('Accept', 'application/json, text/plain, */*');

    if (options.authToken) {
        headers.set('Authorization', `Bearer ${options.authToken}`);
    }

    if (options.body && !isFormData(options.body) && !headers.has('Content-Type')) {
        headers.set('Content-Type', JSON_CONTENT_TYPE);
    }

    return headers;
}

function createFetchOptions(options: HttpRequestOptions): Omit<RequestInit, 'body' | 'method'> {
    const { authToken: _authToken, body: _body, method: _method, ...fetchOptions } = options;

    return fetchOptions;
}

export async function request<TResponse>(
    path: string,
    options: HttpRequestOptions = {},
): Promise<TResponse> {
    const method = options.method ?? 'GET';
    const url = buildUrl(path);
    const body = isBodyAllowed(method) ? createRequestBody(options.body) : undefined;

    const response = await fetch(url, {
        ...createFetchOptions(options),
        body,
        headers: createHeaders(options),
        method,
    });

    const responseBody = await parseResponseBody(response);

    if (!response.ok) {
        throw new HttpError({
            body: responseBody,
            status: response.status,
            statusText: response.statusText,
            url,
        });
    }

    return responseBody as TResponse;
}

export async function requestBlob(path: string, options: HttpRequestOptions = {}): Promise<Blob> {
    const method = options.method ?? 'GET';
    const url = buildUrl(path);

    const response = await fetch(url, {
        ...createFetchOptions(options),
        headers: createHeaders(options),
        method,
    });

    if (!response.ok) {
        const responseBody = await parseResponseBody(response);

        throw new HttpError({
            body: responseBody,
            status: response.status,
            statusText: response.statusText,
            url,
        });
    }

    return response.blob();
}
