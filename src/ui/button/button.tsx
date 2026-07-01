import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

import styles from './button.module.scss';

type ButtonVariant = 'primary' | 'plain';

type ButtonProps = PropsWithChildren<
    {
        className?: string;
        fullWidth?: boolean;
        variant?: ButtonVariant;
    } & ButtonHTMLAttributes<HTMLButtonElement>
>;

export function Button({
    children,
    className,
    fullWidth = false,
    variant = 'primary',
    type = 'button',
    ...props
}: ButtonProps) {
    const classNames = [
        styles.button,
        styles[`button--${variant}`],
        fullWidth ? styles['button--full-width'] : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button className={classNames} type={type} {...props}>
            {children}
        </button>
    );
}
