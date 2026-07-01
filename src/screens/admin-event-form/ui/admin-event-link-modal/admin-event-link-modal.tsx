'use client';

import { useId } from 'react';

import { Button } from '@/ui/button';
import { ModalPortal } from '@/ui/modal-portal';
import { TextField } from '@/ui/text-field';

import styles from './admin-event-link-modal.module.scss';

export type AdminEventLinkModalLabels = {
    title: string;
    label: string;
    placeholder: string;
    save: string;
    cancel: string;
    remove: string;
    close: string;
};

type AdminEventLinkModalProps = {
    canRemoveLink: boolean;
    labels: AdminEventLinkModalLabels;
    value: string;
    onChange: (value: string) => void;
    onClose: () => void;
    onRemove: () => void;
    onSave: () => void;
};

export function AdminEventLinkModal({
    canRemoveLink,
    labels,
    value,
    onChange,
    onClose,
    onRemove,
    onSave,
}: AdminEventLinkModalProps) {
    const titleId = useId();

    return (
        <ModalPortal>
            <div className={styles.adminEventLinkModal} role="presentation">
                <button
                    aria-label={labels.close}
                    className={styles.adminEventLinkModal__overlay}
                    type="button"
                    onClick={onClose}
                />

                <div
                    aria-labelledby={titleId}
                    aria-modal="true"
                    className={styles.adminEventLinkModal__dialog}
                    role="dialog"
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                            onClose();
                        }
                    }}
                >
                    <button
                        aria-label={labels.close}
                        className={styles.adminEventLinkModal__close}
                        type="button"
                        onClick={onClose}
                    />

                    <h3 className={styles.adminEventLinkModal__title} id={titleId}>
                        {labels.title}
                    </h3>

                    <TextField
                        autoFocus
                        fullWidth
                        label={labels.label}
                        placeholder={labels.placeholder}
                        type="url"
                        value={value}
                        onChange={(event) => onChange(event.target.value)}
                    />

                    <div
                        className={[
                            styles.adminEventLinkModal__actions,
                            canRemoveLink
                                ? styles['adminEventLinkModal__actions--withRemove']
                                : null,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    >
                        <Button type="button" variant="plain" onClick={onClose}>
                            {labels.cancel}
                        </Button>

                        {canRemoveLink && (
                            <Button type="button" variant="plain" onClick={onRemove}>
                                {labels.remove}
                            </Button>
                        )}

                        <Button type="button" onClick={onSave}>
                            {labels.save}
                        </Button>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
}
