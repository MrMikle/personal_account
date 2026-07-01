import { z } from 'zod';

type LoginFormSchemaMessages = {
    invalidEmail: string;
    passwordRequired: string;
    passwordMinLength: string;
};

export function createLoginFormSchema(messages: LoginFormSchemaMessages) {
    return z.object({
        email: z.email({
            message: messages.invalidEmail,
        }),

        password: z
            .string()
            .min(1, {
                message: messages.passwordRequired,
            })
            .min(6, {
                message: messages.passwordMinLength,
            }),

        rememberMe: z.boolean(),
    });
}
