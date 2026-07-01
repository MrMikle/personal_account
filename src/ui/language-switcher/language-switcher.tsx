'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import styles from './language-switcher.module.scss';

export type LanguageSwitcherValue = 'ru' | 'en';

type LanguageOption = {
    flagSrc: string;
    label: string;
    value: LanguageSwitcherValue;
};

type LanguageSwitcherVariant = 'full' | 'compact';

type LanguageSwitcherProps = {
    className?: string;
    onChange: (language: LanguageSwitcherValue) => void;
    value: LanguageSwitcherValue;
    variant?: LanguageSwitcherVariant;
};

const languageOptions: LanguageOption[] = [
    {
        value: 'en',
        label: 'English',
        flagSrc: '/icons/flags/en.svg',
    },
    {
        value: 'ru',
        label: 'Русский',
        flagSrc: '/icons/flags/ru.svg',
    },
];

export function LanguageSwitcher({
    className,
    onChange,
    value,
    variant = 'full',
}: LanguageSwitcherProps) {
    const [isOpen, setIsOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);

    const selectedLanguage =
        languageOptions.find((option) => option.value === value) ?? languageOptions[1];

    const classNames = [styles.languageSwitcher, styles[`languageSwitcher--${variant}`], className]
        .filter(Boolean)
        .join(' ');

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelect = (language: LanguageSwitcherValue) => {
        onChange(language);
        setIsOpen(false);
    };

    return (
        <div className={classNames} ref={rootRef}>
            <button
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                aria-label={`Выбрать язык. Текущий язык: ${selectedLanguage.label}`}
                className={styles.languageSwitcher__trigger}
                type="button"
                onClick={() => setIsOpen((currentValue) => !currentValue)}
            >
                <span className={styles.languageSwitcher__currentLabel}>
                    {selectedLanguage.label}
                </span>

                <span className={styles.languageSwitcher__iconGroup}>
                    <Image
                        alt=""
                        className={styles.languageSwitcher__flag}
                        height={20}
                        src={selectedLanguage.flagSrc}
                        width={34}
                    />

                    <span
                        aria-hidden="true"
                        className={[
                            styles.languageSwitcher__chevron,
                            isOpen ? styles['languageSwitcher__chevron--open'] : null,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    >
                        <Image
                            alt=""
                            height={8}
                            src="/icons/chevrons/chevron-black-down.svg"
                            width={12}
                        />
                    </span>
                </span>
            </button>

            {isOpen && (
                <div className={styles.languageSwitcher__dropdown} role="listbox">
                    {languageOptions.map((option, index) => (
                        <div key={option.value}>
                            <button
                                aria-selected={option.value === value}
                                className={styles.languageSwitcher__option}
                                role="option"
                                type="button"
                                onClick={() => handleSelect(option.value)}
                            >
                                <span className={styles.languageSwitcher__optionLabel}>
                                    {option.label}
                                </span>

                                <Image
                                    alt=""
                                    className={styles.languageSwitcher__flag}
                                    height={20}
                                    src={option.flagSrc}
                                    width={34}
                                />
                            </button>

                            {index !== languageOptions.length - 1 && (
                                <div className={styles.languageSwitcher__divider} />
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
