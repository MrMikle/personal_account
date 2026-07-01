import { z } from 'zod';

type ExternalRegistrationFormSchemaMessages = {
    emailRequired: string;
    invalidEmail: string;
    invalidPhone: string;
    nameRequired: string;
    phoneRequired: string;
};

const PHONE_REGEXP = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

export function createExternalRegistrationFormSchema(
    messages: ExternalRegistrationFormSchemaMessages,
) {
    return z.object({
        name: z.string().trim().min(1, {
            message: messages.nameRequired,
        }),

        email: z
            .string()
            .trim()
            .min(1, {
                message: messages.emailRequired,
            })
            .email({
                message: messages.invalidEmail,
            }),

        phone: z
            .string()
            .trim()
            .min(1, {
                message: messages.phoneRequired,
            })
            .regex(PHONE_REGEXP, {
                message: messages.invalidPhone,
            }),

        additionalInfo: z.string().trim(),
    });
}
