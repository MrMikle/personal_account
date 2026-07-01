import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';

import { APP_LOCALE_COOKIE_NAME, parseAppLocale } from './config';

export default getRequestConfig(async () => {
    const cookieStore = await cookies();
    const locale = parseAppLocale(cookieStore.get(APP_LOCALE_COOKIE_NAME)?.value);

    return {
        locale,
        messages: {
            Auth: (await import(`./messages/${locale}/auth.json`)).default,
            Sidebar: (await import(`./messages/${locale}/sidebar.json`)).default,
            Errors: (await import(`./messages/${locale}/errors.json`)).default,
            Toasts: (await import(`./messages/${locale}/toasts.json`)).default,
            Profile: (await import(`./messages/${locale}/profile.json`)).default,
            UsefulServices: (await import(`./messages/${locale}/useful-services.json`)).default,
            Events: (await import(`./messages/${locale}/events.json`)).default,
            Certificates: (await import(`./messages/${locale}/certificates.json`)).default,
            Admin: (await import(`./messages/${locale}/admin.json`)).default,
        },
    };
});
