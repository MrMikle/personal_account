import type { Metadata } from 'next';
import { Raleway, Roboto } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';

import { DependenciesProvider } from '@/app/providers';

import { ToastProvider } from '@/widgets/toast-provider';

import '@daypicker/react/style.css';
import 'react-easy-crop/react-easy-crop.css';
import './globals.css';
import '@/styles/index.scss';

const raleway = Raleway({
    subsets: ['latin', 'cyrillic'],
    weight: ['400', '500', '600'],
    variable: '--font-raleway',
});

const roboto = Roboto({
    subsets: ['latin', 'cyrillic'],
    weight: ['400'],
    variable: '--font-roboto',
});

export const metadata: Metadata = {
    title: 'Личный кабинет',
    description: 'Личный кабинет студента и сотрудника',
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const locale = await getLocale();

    return (
        <html lang={locale} className={`${raleway.variable} ${roboto.variable}`}>
            <body>
                <DependenciesProvider>
                    <NextIntlClientProvider>
                        <ToastProvider>{children}</ToastProvider>
                    </NextIntlClientProvider>
                </DependenciesProvider>
            </body>
        </html>
    );
}
