'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { DayPicker } from '@daypicker/react';
import type { Locale } from 'date-fns';
import { format } from 'date-fns';
import { enUS, ru } from 'date-fns/locale';
import type { CSSProperties } from 'react';

import {
    type DatePickerTimeParts,
    formatDatePickerDisplayValue,
    formatDatePickerValue,
    getDatePickerTimeParts,
    parseDatePickerValue,
} from './date-picker.helpers';
import type { DatePickerLocale, DatePickerMode } from './date-picker.types';

import styles from './date-picker.module.scss';

type DatePickerProps = {
    calendarLabel: string;
    clearLabel: string;
    label: string;
    locale: DatePickerLocale;
    placeholder: string;
    value: string;
    className?: string;
    endYear?: number;
    error?: boolean;
    errorMessage?: string;
    id?: string;
    minuteStep?: number;
    mode?: DatePickerMode;
    startYear?: number;
    iconSrc?: string;
    supportingText?: string;
    onChange: (value: string) => void;
};

type OpenDropdown = 'month' | 'year' | 'hours' | 'minutes' | null;

const DATE_PICKER_LOCALES = {
    ru,
    en: enUS,
} satisfies Record<DatePickerLocale, Locale>;

const DEFAULT_YEARS_BEFORE = 10;
const DEFAULT_YEARS_AFTER = 10;

const DEFAULT_TIME: DatePickerTimeParts = {
    hours: 0,
    minutes: 0,
};

const POPOVER_GAP = 8;
const POPOVER_MIN_WIDTH = 320;
const POPOVER_MOBILE_BREAKPOINT = 600;
const POPOVER_VIEWPORT_PADDING = 16;

function getMonthIndex(date: Date) {
    return date.getFullYear() * 12 + date.getMonth();
}

function clampMonth(date: Date, startMonth: Date, endMonth: Date) {
    const monthIndex = getMonthIndex(date);
    const startMonthIndex = getMonthIndex(startMonth);
    const endMonthIndex = getMonthIndex(endMonth);

    if (monthIndex < startMonthIndex) {
        return startMonth;
    }

    if (monthIndex > endMonthIndex) {
        return endMonth;
    }

    return date;
}

function capitalizeFirstLetter(value: string) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatTimePart(value: number) {
    return value.toString().padStart(2, '0');
}

function normalizeMinuteStep(minuteStep: number) {
    if (!Number.isFinite(minuteStep) || minuteStep < 1) {
        return 1;
    }

    return Math.min(Math.trunc(minuteStep), 30);
}

export function DatePicker({
    calendarLabel,
    className,
    clearLabel,
    endYear,
    id,
    label,
    locale,
    minuteStep = 5,
    mode = 'date',
    placeholder,
    startYear,
    error = false,
    errorMessage,
    supportingText,
    iconSrc,
    value,
    onChange,
}: DatePickerProps) {
    const generatedId = useId();
    const rootRef = useRef<HTMLDivElement | null>(null);

    const selectedDate = parseDatePickerValue(value);
    const displayValue = formatDatePickerDisplayValue(value, mode);
    const isDateTimeMode = mode === 'dateTime';

    const currentYear = new Date().getFullYear();
    const startMonth = useMemo(
        () => new Date(startYear ?? currentYear - DEFAULT_YEARS_BEFORE, 0),
        [currentYear, startYear],
    );
    const endMonth = useMemo(
        () => new Date(endYear ?? currentYear + DEFAULT_YEARS_AFTER, 11),
        [currentYear, endYear],
    );

    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
    const [popoverStyle, setPopoverStyle] = useState<CSSProperties | undefined>();
    const [pendingTime, setPendingTime] = useState<DatePickerTimeParts>(
        () => getDatePickerTimeParts(value) ?? DEFAULT_TIME,
    );

    const selectedTime = getDatePickerTimeParts(value) ?? pendingTime;
    const [calendarMonth, setCalendarMonth] = useState(() =>
        clampMonth(selectedDate ?? new Date(), startMonth, endMonth),
    );

    const inputId = id ?? generatedId;
    const hasError = error || Boolean(errorMessage);
    const helperText = hasError ? errorMessage : supportingText;
    const helperTextId = helperText ? `${inputId}-supporting-text` : undefined;
    const dateFnsLocale = DATE_PICKER_LOCALES[locale];
    const normalizedMinuteStep = normalizeMinuteStep(minuteStep);

    const months = useMemo(
        () =>
            Array.from({ length: 12 }, (_, monthIndex) => ({
                value: monthIndex,
                label: capitalizeFirstLetter(
                    format(new Date(2024, monthIndex, 1), 'LLLL', {
                        locale: dateFnsLocale,
                    }),
                ),
            })),
        [dateFnsLocale],
    );

    const years = useMemo(() => {
        const firstYear = startMonth.getFullYear();
        const lastYear = endMonth.getFullYear();

        return Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index);
    }, [endMonth, startMonth]);

    const hours = useMemo(
        () =>
            Array.from({ length: 24 }, (_, hour) => ({
                value: hour,
                label: formatTimePart(hour),
            })),
        [],
    );

    const minutes = useMemo(() => {
        const minuteValues = new Set<number>();

        for (let minute = 0; minute < 60; minute += normalizedMinuteStep) {
            minuteValues.add(minute);
        }

        minuteValues.add(selectedTime.minutes);

        return Array.from(minuteValues)
            .sort((firstMinute, secondMinute) => firstMinute - secondMinute)
            .map((minute) => ({
                value: minute,
                label: formatTimePart(minute),
            }));
    }, [normalizedMinuteStep, selectedTime.minutes]);

    const updatePopoverPosition = useCallback(() => {
        if (window.innerWidth > POPOVER_MOBILE_BREAKPOINT) {
            setPopoverStyle(undefined);

            return;
        }

        const root = rootRef.current;

        if (!root) {
            return;
        }

        const rect = root.getBoundingClientRect();
        const maxWidth = window.innerWidth - POPOVER_VIEWPORT_PADDING * 2;
        const width = Math.min(Math.max(rect.width, POPOVER_MIN_WIDTH), maxWidth);
        const left = Math.min(
            Math.max(rect.left, POPOVER_VIEWPORT_PADDING),
            window.innerWidth - POPOVER_VIEWPORT_PADDING - width,
        );
        const top = rect.bottom + POPOVER_GAP;

        setPopoverStyle({
            left,
            maxHeight: `calc(100dvh - ${top + POPOVER_VIEWPORT_PADDING}px)`,
            minWidth: 0,
            overflowY: 'auto',
            position: 'fixed',
            top,
            width,
        });
    }, []);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) {
                setIsOpen(false);
                setOpenDropdown(null);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                setOpenDropdown(null);
            }
        };

        const handleResize = () => {
            updatePopoverPosition();
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        window.addEventListener('resize', handleResize);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, updatePopoverPosition]);

    const handleToggle = () => {
        setIsOpen((currentValue) => {
            const nextValue = !currentValue;

            if (nextValue) {
                setCalendarMonth(clampMonth(selectedDate ?? new Date(), startMonth, endMonth));
                updatePopoverPosition();
            } else {
                setOpenDropdown(null);
                setPopoverStyle(undefined);
            }

            return nextValue;
        });
    };

    const handleSelect = (date: Date | undefined) => {
        if (!date) {
            return;
        }

        onChange(formatDatePickerValue(date, mode, selectedTime));
        setOpenDropdown(null);

        if (!isDateTimeMode) {
            setIsOpen(false);
            setPopoverStyle(undefined);
        }
    };

    const handleTimeChange = (timePart: keyof DatePickerTimeParts, nextValue: number) => {
        const nextTime = {
            ...selectedTime,
            [timePart]: nextValue,
        };

        setPendingTime(nextTime);
        setOpenDropdown(null);

        if (selectedDate) {
            onChange(formatDatePickerValue(selectedDate, mode, nextTime));
        }
    };

    const handleClear = () => {
        onChange('');
        setPendingTime(DEFAULT_TIME);
        setIsOpen(false);
        setOpenDropdown(null);
        setPopoverStyle(undefined);
    };

    const handlePreviousMonth = () => {
        setCalendarMonth((currentMonth) =>
            clampMonth(
                new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
                startMonth,
                endMonth,
            ),
        );
        setOpenDropdown(null);
    };

    const handleNextMonth = () => {
        setCalendarMonth((currentMonth) =>
            clampMonth(
                new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
                startMonth,
                endMonth,
            ),
        );
        setOpenDropdown(null);
    };

    const handleMonthChange = (monthIndex: number) => {
        setCalendarMonth((currentMonth) =>
            clampMonth(new Date(currentMonth.getFullYear(), monthIndex, 1), startMonth, endMonth),
        );
        setOpenDropdown(null);
    };

    const handleYearChange = (year: number) => {
        setCalendarMonth((currentMonth) =>
            clampMonth(new Date(year, currentMonth.getMonth(), 1), startMonth, endMonth),
        );
        setOpenDropdown(null);
    };

    const isPreviousMonthDisabled = getMonthIndex(calendarMonth) <= getMonthIndex(startMonth);
    const isNextMonthDisabled = getMonthIndex(calendarMonth) >= getMonthIndex(endMonth);

    const selectedMonthLabel = months[calendarMonth.getMonth()]?.label;
    const selectedYear = calendarMonth.getFullYear();

    const rootClassNames = [
        styles.datePicker,
        hasError ? styles['datePicker--error'] : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const rootStyle = iconSrc
        ? ({
              '--date-picker-icon': `url('${iconSrc}')`,
          } as CSSProperties)
        : undefined;

    const buttonClassNames = [
        styles.datePicker__button,
        isOpen ? styles['datePicker__button--open'] : null,
    ]
        .filter(Boolean)
        .join(' ');

    const footerClassNames = styles.datePicker__footer;

    return (
        <div ref={rootRef} className={rootClassNames} style={rootStyle}>
            <label className={styles.datePicker__label} htmlFor={inputId}>
                {label}
            </label>

            <button
                aria-describedby={helperTextId}
                aria-expanded={isOpen}
                aria-haspopup="dialog"
                className={buttonClassNames}
                id={inputId}
                type="button"
                onClick={handleToggle}
            >
                <span
                    className={[
                        styles.datePicker__value,
                        !displayValue ? styles['datePicker__value--placeholder'] : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                >
                    {displayValue || placeholder}
                </span>

                <span className={styles.datePicker__icon} aria-hidden="true" />
            </button>

            {helperText && (
                <p className={styles.datePicker__supportingText} id={helperTextId}>
                    {helperText}
                </p>
            )}

            {isOpen && (
                <div
                    aria-label={calendarLabel}
                    className={styles.datePicker__popover}
                    role="dialog"
                    style={popoverStyle}
                >
                    <div className={styles.datePicker__calendarHeader}>
                        <button
                            aria-label={locale === 'ru' ? 'Предыдущий месяц' : 'Previous month'}
                            className={`${styles.datePicker__navButton} ${styles['datePicker__navButton--previous']}`}
                            disabled={isPreviousMonthDisabled}
                            type="button"
                            onClick={handlePreviousMonth}
                        >
                            <span className={styles.datePicker__navIcon} aria-hidden="true" />
                        </button>

                        <div className={styles.datePicker__headerControls}>
                            <div className={styles.datePicker__selectors}>
                                <div className={styles.datePicker__selector}>
                                    <button
                                        aria-expanded={openDropdown === 'month'}
                                        aria-haspopup="listbox"
                                        className={[
                                            styles.datePicker__selectorButton,
                                            openDropdown === 'month'
                                                ? styles['datePicker__selectorButton--open']
                                                : null,
                                        ]
                                            .filter(Boolean)
                                            .join(' ')}
                                        type="button"
                                        onClick={() =>
                                            setOpenDropdown((currentValue) =>
                                                currentValue === 'month' ? null : 'month',
                                            )
                                        }
                                    >
                                        <span>{selectedMonthLabel}</span>
                                        <span
                                            className={styles.datePicker__selectorChevron}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    {openDropdown === 'month' && (
                                        <div
                                            className={styles.datePicker__selectorMenu}
                                            role="listbox"
                                        >
                                            {months.map((month) => (
                                                <button
                                                    key={month.value}
                                                    aria-selected={
                                                        month.value === calendarMonth.getMonth()
                                                    }
                                                    className={[
                                                        styles.datePicker__selectorOption,
                                                        month.value === calendarMonth.getMonth()
                                                            ? styles[
                                                                  'datePicker__selectorOption--active'
                                                              ]
                                                            : null,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(' ')}
                                                    role="option"
                                                    type="button"
                                                    onClick={() => handleMonthChange(month.value)}
                                                >
                                                    {month.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className={styles.datePicker__selector}>
                                    <button
                                        aria-expanded={openDropdown === 'year'}
                                        aria-haspopup="listbox"
                                        className={[
                                            styles.datePicker__selectorButton,
                                            openDropdown === 'year'
                                                ? styles['datePicker__selectorButton--open']
                                                : null,
                                        ]
                                            .filter(Boolean)
                                            .join(' ')}
                                        type="button"
                                        onClick={() =>
                                            setOpenDropdown((currentValue) =>
                                                currentValue === 'year' ? null : 'year',
                                            )
                                        }
                                    >
                                        <span>{selectedYear}</span>
                                        <span
                                            className={styles.datePicker__selectorChevron}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    {openDropdown === 'year' && (
                                        <div
                                            className={styles.datePicker__selectorMenu}
                                            role="listbox"
                                        >
                                            {years.map((year) => (
                                                <button
                                                    key={year}
                                                    aria-selected={year === selectedYear}
                                                    className={[
                                                        styles.datePicker__selectorOption,
                                                        year === selectedYear
                                                            ? styles[
                                                                  'datePicker__selectorOption--active'
                                                              ]
                                                            : null,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(' ')}
                                                    role="option"
                                                    type="button"
                                                    onClick={() => handleYearChange(year)}
                                                >
                                                    {year}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {isDateTimeMode && (
                                <div className={styles.datePicker__timePanel}>
                                    <span className={styles.datePicker__timeLabel}>
                                        {locale === 'ru' ? 'Время' : 'Time'}
                                    </span>

                                    <div className={styles.datePicker__timeSelectors}>
                                        <div className={styles.datePicker__selector}>
                                            <button
                                                aria-expanded={openDropdown === 'hours'}
                                                aria-haspopup="listbox"
                                                className={[
                                                    styles.datePicker__selectorButton,
                                                    openDropdown === 'hours'
                                                        ? styles['datePicker__selectorButton--open']
                                                        : null,
                                                ]
                                                    .filter(Boolean)
                                                    .join(' ')}
                                                type="button"
                                                onClick={() =>
                                                    setOpenDropdown((currentValue) =>
                                                        currentValue === 'hours' ? null : 'hours',
                                                    )
                                                }
                                            >
                                                <span>{formatTimePart(selectedTime.hours)}</span>
                                                <span
                                                    className={styles.datePicker__selectorChevron}
                                                    aria-hidden="true"
                                                />
                                            </button>

                                            {openDropdown === 'hours' && (
                                                <div
                                                    className={styles.datePicker__selectorMenu}
                                                    role="listbox"
                                                >
                                                    {hours.map((hour) => (
                                                        <button
                                                            key={hour.value}
                                                            aria-selected={
                                                                hour.value === selectedTime.hours
                                                            }
                                                            className={[
                                                                styles.datePicker__selectorOption,
                                                                hour.value === selectedTime.hours
                                                                    ? styles[
                                                                          'datePicker__selectorOption--active'
                                                                      ]
                                                                    : null,
                                                            ]
                                                                .filter(Boolean)
                                                                .join(' ')}
                                                            role="option"
                                                            type="button"
                                                            onClick={() =>
                                                                handleTimeChange(
                                                                    'hours',
                                                                    hour.value,
                                                                )
                                                            }
                                                        >
                                                            {hour.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        <span className={styles.datePicker__timeSeparator}>:</span>

                                        <div className={styles.datePicker__selector}>
                                            <button
                                                aria-expanded={openDropdown === 'minutes'}
                                                aria-haspopup="listbox"
                                                className={[
                                                    styles.datePicker__selectorButton,
                                                    openDropdown === 'minutes'
                                                        ? styles['datePicker__selectorButton--open']
                                                        : null,
                                                ]
                                                    .filter(Boolean)
                                                    .join(' ')}
                                                type="button"
                                                onClick={() =>
                                                    setOpenDropdown((currentValue) =>
                                                        currentValue === 'minutes'
                                                            ? null
                                                            : 'minutes',
                                                    )
                                                }
                                            >
                                                <span>{formatTimePart(selectedTime.minutes)}</span>
                                                <span
                                                    className={styles.datePicker__selectorChevron}
                                                    aria-hidden="true"
                                                />
                                            </button>

                                            {openDropdown === 'minutes' && (
                                                <div
                                                    className={styles.datePicker__selectorMenu}
                                                    role="listbox"
                                                >
                                                    {minutes.map((minute) => (
                                                        <button
                                                            key={minute.value}
                                                            aria-selected={
                                                                minute.value ===
                                                                selectedTime.minutes
                                                            }
                                                            className={[
                                                                styles.datePicker__selectorOption,
                                                                minute.value ===
                                                                selectedTime.minutes
                                                                    ? styles[
                                                                          'datePicker__selectorOption--active'
                                                                      ]
                                                                    : null,
                                                            ]
                                                                .filter(Boolean)
                                                                .join(' ')}
                                                            role="option"
                                                            type="button"
                                                            onClick={() =>
                                                                handleTimeChange(
                                                                    'minutes',
                                                                    minute.value,
                                                                )
                                                            }
                                                        >
                                                            {minute.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <button
                            aria-label={locale === 'ru' ? 'Следующий месяц' : 'Next month'}
                            className={`${styles.datePicker__navButton} ${styles['datePicker__navButton--next']}`}
                            disabled={isNextMonthDisabled}
                            type="button"
                            onClick={handleNextMonth}
                        >
                            <span className={styles.datePicker__navIcon} aria-hidden="true" />
                        </button>
                    </div>

                    <DayPicker
                        showOutsideDays
                        hideNavigation
                        captionLayout="label"
                        endMonth={endMonth}
                        locale={dateFnsLocale}
                        mode="single"
                        month={calendarMonth}
                        selected={selectedDate}
                        startMonth={startMonth}
                        weekStartsOn={1}
                        onMonthChange={setCalendarMonth}
                        onSelect={handleSelect}
                    />

                    {selectedDate && (
                        <div className={footerClassNames}>
                            <button
                                className={styles.datePicker__clearButton}
                                type="button"
                                onClick={handleClear}
                            >
                                {clearLabel}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
