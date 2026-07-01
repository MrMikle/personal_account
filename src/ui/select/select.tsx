'use client';

import { useId, useState } from 'react';

import styles from './select.module.scss';

export type SelectOption<T extends string = string> = {
    label: string;
    value: T;
};

type SelectProps<T extends string = string> = {
    className?: string;
    disabled?: boolean;
    error?: boolean;
    errorMessage?: string;
    fullWidth?: boolean;
    label: string;
    options: SelectOption<T>[];
    placeholder?: string;
    supportingText?: string;
    value: T | '';
    onChange: (value: T | '') => void;
};

export function Select<T extends string = string>({
    className,
    disabled = false,
    error = false,
    errorMessage,
    fullWidth = false,
    label,
    options,
    placeholder,
    supportingText,
    value,
    onChange,
}: SelectProps<T>) {
    const generatedId = useId();
    const listboxId = `${generatedId}-listbox`;
    const supportingTextId = `${generatedId}-supporting-text`;

    const [isOpen, setIsOpen] = useState(false);

    const selectedOption = options.find((option) => option.value === value);
    const hasError = error || Boolean(errorMessage);
    const helperText = hasError ? errorMessage : supportingText;

    const classNames = [
        styles.select,
        fullWidth ? styles['select--full-width'] : null,
        isOpen ? styles['select--open'] : null,
        hasError ? styles['select--error'] : null,
        disabled ? styles['select--disabled'] : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    function handleToggle() {
        if (disabled) {
            return;
        }

        setIsOpen((currentValue) => !currentValue);
    }

    function handleChange(nextValue: T | '') {
        onChange(nextValue);
        setIsOpen(false);
    }

    return (
        <div
            className={classNames}
            onBlur={(event) => {
                const nextTarget = event.relatedTarget;

                if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                    setIsOpen(false);
                }
            }}
        >
            <div className={styles.select__control}>
                <span className={styles.select__label}>{label}</span>

                <button
                    aria-controls={listboxId}
                    aria-describedby={helperText ? supportingTextId : undefined}
                    aria-expanded={isOpen}
                    aria-haspopup="listbox"
                    className={styles.select__button}
                    disabled={disabled}
                    type="button"
                    onClick={handleToggle}
                >
                    <span
                        className={[
                            styles.select__value,
                            selectedOption ? null : styles['select__value--empty'],
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    >
                        {selectedOption?.label ?? placeholder ?? label}
                    </span>

                    <span className={styles.select__chevron} aria-hidden="true" />
                </button>

                <div
                    className={[
                        styles.select__dropdown,
                        isOpen ? styles['select__dropdown--open'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    <div className={styles.select__dropdownInner} id={listboxId} role="listbox">
                        {options.map((option) => (
                            <button
                                key={option.value || 'empty'}
                                aria-selected={option.value === value}
                                className={[
                                    styles.select__option,
                                    option.value === value
                                        ? styles['select__option--active']
                                        : null,
                                ]
                                    .filter(Boolean)
                                    .join(' ')}
                                role="option"
                                type="button"
                                onClick={() => handleChange(option.value)}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {helperText && (
                <p className={styles.select__supportingText} id={supportingTextId}>
                    {helperText}
                </p>
            )}
        </div>
    );
}
