'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import { LanguageSwitcher } from '@/ui/language-switcher';

import { APP_LOCALE_COOKIE_NAME, type AppLocale, parseAppLocale } from '@/i18n/config';

type AppLanguageSwitcherProps = {
    className?: string;
    variant?: 'full' | 'compact';
};

const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function saveLocaleCookie(locale: AppLocale) {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';

    document.cookie = `${APP_LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=${LANGUAGE_COOKIE_MAX_AGE}; SameSite=Strict${secure}`;
}

export function AppLanguageSwitcher({ className, variant = 'full' }: AppLanguageSwitcherProps) {
    const router = useRouter();
    const locale = parseAppLocale(useLocale());
    const [, startTransition] = useTransition();

    const handleChange = (nextLocale: AppLocale) => {
        saveLocaleCookie(nextLocale);

        startTransition(() => {
            router.refresh();
        });
    };

    return (
        <LanguageSwitcher
            className={className}
            value={locale}
            variant={variant}
            onChange={handleChange}
        />
    );
}
