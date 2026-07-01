import { type InputHTMLAttributes, useId } from 'react';

import styles from './switch.module.scss';

type SwitchLabelPosition = 'left' | 'right' | 'top';

type SwitchProps = {
    className?: string;
    label?: string;
    labelPosition?: SwitchLabelPosition;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

export function Switch({
    className,
    disabled,
    id,
    label,
    labelPosition = 'right',
    ...props
}: SwitchProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const labelElement = label ? <span className={styles.switch__label}>{label}</span> : null;

    const classNames = [
        styles.switch,
        styles[`switch--label-${labelPosition}`],
        disabled ? styles['switch--disabled'] : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <label className={classNames} htmlFor={inputId}>
            <input
                className={styles.switch__input}
                disabled={disabled}
                id={inputId}
                type="checkbox"
                {...props}
            />

            {(labelPosition === 'left' || labelPosition === 'top') && labelElement}

            <span className={styles.switch__track}>
                <span className={styles.switch__thumb} />
            </span>

            {labelPosition === 'right' && labelElement}
        </label>
    );
}
