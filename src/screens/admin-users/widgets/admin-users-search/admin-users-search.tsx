import type React from 'react';

import { Button } from '@/ui/button';

import styles from './admin-users-search.module.scss';

type AdminUsersSearchProps = {
    initialValue: string;
    placeholder: string;
    submitText: string;
    onSubmit: (value: string) => void;
};

export function AdminUsersSearch({
    initialValue,
    placeholder,
    submitText,
    onSubmit,
}: AdminUsersSearchProps) {
    const handleSubmit: React.ComponentProps<'form'>['onSubmit'] = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const searchValue = String(formData.get('name') ?? '');

        onSubmit(searchValue);
    };

    return (
        <form className={styles.adminUsersSearch} onSubmit={handleSubmit}>
            <label className={styles.adminUsersSearch__field}>
                <span className={styles.adminUsersSearch__icon} aria-hidden="true" />

                <input
                    className={styles.adminUsersSearch__input}
                    defaultValue={initialValue}
                    name="name"
                    placeholder={placeholder}
                    type="search"
                />
            </label>

            <Button className={styles.adminUsersSearch__button} type="submit">
                {submitText}
            </Button>
        </form>
    );
}
