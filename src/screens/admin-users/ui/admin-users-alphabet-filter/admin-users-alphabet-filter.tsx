import type { CSSProperties } from 'react';

import {
    ADMIN_USERS_ALPHABET,
    ADMIN_USERS_ALPHABET_COLLAPSED_LABEL,
} from '../../model/admin-users-page.helpers';

import styles from './admin-users-alphabet-filter.module.scss';

type AlphabetLetterStyle = CSSProperties & {
    '--letter-index': number;
};

type AdminUsersAlphabetFilterProps = {
    activeLetter: string;
    isExpanded: boolean;
    toggleLabel: string;
    onLetterClick: (letter: string) => void;
    onToggle: () => void;
};

export function AdminUsersAlphabetFilter({
    activeLetter,
    isExpanded,
    toggleLabel,
    onLetterClick,
    onToggle,
}: AdminUsersAlphabetFilterProps) {
    function handleLetterClick(letter: string) {
        onLetterClick(letter);
    }

    return (
        <div className={styles.adminUsersAlphabetFilter}>
            <button
                aria-expanded={isExpanded}
                aria-label={toggleLabel}
                className={styles.adminUsersAlphabetFilter__arrow}
                type="button"
                onClick={onToggle}
            >
                <span
                    className={[
                        styles.adminUsersAlphabetFilter__arrowIcon,
                        styles['adminUsersAlphabetFilter__arrowIcon--left'],
                    ].join(' ')}
                    aria-hidden="true"
                />
            </button>

            {!isExpanded && (
                <button
                    aria-expanded={isExpanded}
                    className={styles.adminUsersAlphabetFilter__range}
                    type="button"
                    onClick={onToggle}
                >
                    {activeLetter || ADMIN_USERS_ALPHABET_COLLAPSED_LABEL}
                </button>
            )}

            {isExpanded && (
                <div className={styles.adminUsersAlphabetFilter__letters}>
                    {ADMIN_USERS_ALPHABET.map((letter, index) => {
                        const isActive = activeLetter === letter;

                        return (
                            <button
                                key={letter}
                                aria-pressed={isActive}
                                className={[
                                    styles.adminUsersAlphabetFilter__letter,
                                    isActive
                                        ? styles['adminUsersAlphabetFilter__letter--active']
                                        : null,
                                ]
                                    .filter(Boolean)
                                    .join(' ')}
                                style={{ '--letter-index': index } as AlphabetLetterStyle}
                                type="button"
                                onClick={() => handleLetterClick(letter)}
                            >
                                {letter}
                            </button>
                        );
                    })}
                </div>
            )}

            <button
                aria-expanded={isExpanded}
                aria-label={toggleLabel}
                className={[
                    styles.adminUsersAlphabetFilter__arrow,
                    isExpanded ? styles['adminUsersAlphabetFilter__arrow--expandedRight'] : null,
                ]
                    .filter(Boolean)
                    .join(' ')}
                type="button"
                onClick={onToggle}
            >
                <span
                    className={[
                        styles.adminUsersAlphabetFilter__arrowIcon,
                        styles['adminUsersAlphabetFilter__arrowIcon--right'],
                    ].join(' ')}
                    aria-hidden="true"
                />
            </button>
        </div>
    );
}
