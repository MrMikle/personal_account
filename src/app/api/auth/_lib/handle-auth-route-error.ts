import { NextResponse } from 'next/server';
import { z } from 'zod';

import { HttpError } from '@/data/api';

function getHttpErrorMessage(error: HttpError): string {
    if (typeof error.body === 'string') {
        return error.body;
    }

    if (typeof error.body === 'object' && error.body !== null) {
        const body = error.body as {
            detail?: string;
            Detail?: string;
            message?: string;
            Message?: string;
            title?: string;
            Title?: string;
        };

        return (
            body.message ??
            body.Message ??
            body.detail ??
            body.Detail ??
            body.title ??
            body.Title ??
            error.message
        );
    }

    return error.message;
}

export function handleAuthRouteError(error: unknown) {
    if (error instanceof HttpError) {
        return NextResponse.json(
            {
                message: getHttpErrorMessage(error),
            },
            {
                status: error.status,
            },
        );
    }

    if (error instanceof z.ZodError) {
        return NextResponse.json(
            {
                message: 'Некорректные данные запроса',
            },
            {
                status: 400,
            },
        );
    }

    console.error('Unexpected auth route error:', error);

    return NextResponse.json(
        {
            message: 'Не удалось выполнить запрос авторизации',
        },
        {
            status: 500,
        },
    );
}
