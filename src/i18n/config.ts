export const APP_LOCALE_COOKIE_NAME = 'app-language';

export const DEFAULT_LOCALE = 'ru';

export const LOCALES = ['ru', 'en'] as const;

export type AppLocale = (typeof LOCALES)[number];

export function isAppLocale(value: unknown): value is AppLocale {
    return value === 'ru' || value === 'en';
}

export function parseAppLocale(value: string | null | undefined): AppLocale {
    return isAppLocale(value) ? value : DEFAULT_LOCALE;
}
