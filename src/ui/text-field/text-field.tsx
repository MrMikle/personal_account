import { type InputHTMLAttributes, useId } from 'react';

import styles from './text-field.module.scss';

type TextFieldProps = {
    className?: string;
    error?: boolean;
    errorMessage?: string;
    fullWidth?: boolean;
    label?: string;
    supportingText?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function TextField({
    className,
    disabled,
    error = false,
    errorMessage,
    fullWidth = false,
    id,
    label,
    supportingText,
    ...props
}: TextFieldProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const hasError = error || Boolean(errorMessage);
    const helperText = hasError ? errorMessage : supportingText;

    const classNames = [
        styles.textField,
        fullWidth ? styles['textField--full-width'] : null,
        hasError ? styles['textField--error'] : null,
        disabled ? styles['textField--disabled'] : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={classNames}>
            <div className={styles.textField__control}>
                {label && (
                    <label className={styles.textField__label} htmlFor={inputId}>
                        {label}
                    </label>
                )}

                <input
                    className={styles.textField__input}
                    disabled={disabled}
                    id={inputId}
                    {...props}
                />
            </div>

            {helperText && <p className={styles.textField__supportingText}>{helperText}</p>}
        </div>
    );
}
