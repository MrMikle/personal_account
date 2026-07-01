'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { useDependencies } from '@/app/providers';

import { useToast } from '@/widgets/toast-provider';

import { Button } from '@/ui/button';
import { Switch } from '@/ui/switch';
import { TextField } from '@/ui/text-field';

import { createAuthSession } from '@/domain/auth';

import { createLoginFormSchema } from './login-form.schema';
import type { LoginFormValues } from './login-form.types';

import styles from './login-form.module.scss';

export function LoginForm() {
    const { showToast } = useToast();
    const { authGateway, authSessionStore, currentUserStore } = useDependencies();
    const [formError, setFormError] = useState<string | null>(null);
    const router = useRouter();
    const t = useTranslations('Auth');

    const loginFormSchema = useMemo(
        () =>
            createLoginFormSchema({
                invalidEmail: t('validation.invalidEmail'),
                passwordRequired: t('validation.passwordRequired'),
                passwordMinLength: t('validation.passwordMinLength'),
            }),
        [t],
    );

    const {
        formState: { errors, isSubmitting },
        handleSubmit,
        register,
    } = useForm<LoginFormValues>({
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
        resolver: zodResolver(loginFormSchema),
    });

    const onSubmit = async (values: LoginFormValues) => {
        setFormError(null);

        try {
            const tokenPair = await authGateway.login({
                email: values.email,
                password: values.password,
                rememberMe: values.rememberMe,
            });

            authSessionStore.save(createAuthSession(tokenPair, values.rememberMe));
            currentUserStore.clear();

            showToast({
                type: 'success',
                message: t('loginSuccess'),
            });

            router.replace('/profile');
        } catch (error) {
            const message = error instanceof Error ? error.message : t('loginFailed');

            setFormError(message);

            showToast({
                type: 'error',
                message,
            });
        }
    };

    return (
        <section className={styles.loginForm}>
            <h1 className={styles.loginForm__title}>{t('loginTitle')}</h1>

            <form className={styles.loginForm__form} onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.loginForm__fields}>
                    <TextField
                        fullWidth
                        autoComplete="email"
                        errorMessage={errors.email?.message}
                        label={t('emailLabel')}
                        placeholder={t('emailPlaceholder')}
                        type="email"
                        {...register('email')}
                    />

                    <TextField
                        fullWidth
                        autoComplete="current-password"
                        errorMessage={errors.password?.message}
                        label={t('passwordLabel')}
                        placeholder={t('passwordPlaceholder')}
                        type="password"
                        {...register('password')}
                    />
                </div>

                <div className={styles.loginForm__actions}>
                    <Switch
                        className={styles.loginForm__rememberSwitch}
                        label={t('rememberMe')}
                        {...register('rememberMe')}
                    />

                    <Button disabled={isSubmitting} fullWidth type="submit">
                        {t('submit')}
                    </Button>

                    {formError && <p className={styles.loginForm__error}>{formError}</p>}
                </div>
            </form>
        </section>
    );
}
