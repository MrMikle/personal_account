'use client';

import { useId } from 'react';

import { Button } from '@/ui/button';
import { ModalPortal } from '@/ui/modal-portal';

import styles from './delete-confirm-modal.module.scss';

type DeleteConfirmModalLabels = {
    cancel: string;
    close: string;
    confirm: string;
    description: string;
};

type DeleteConfirmModalProps = {
    isDeleting: boolean;
    itemTitle: string;
    labels: DeleteConfirmModalLabels;
    title: string;
    onClose: () => void;
    onConfirm: () => Promise<void> | void;
};

export function DeleteConfirmModal({
    isDeleting,
    itemTitle,
    labels,
    title,
    onClose,
    onConfirm,
}: DeleteConfirmModalProps) {
    const titleId = useId();

    return (
        <ModalPortal>
            <div className={styles.deleteConfirmModal} role="presentation">
                <button
                    aria-label={labels.close}
                    className={styles.deleteConfirmModal__overlay}
                    disabled={isDeleting}
                    type="button"
                    onClick={onClose}
                />

                <div
                    aria-labelledby={titleId}
                    aria-modal="true"
                    className={styles.deleteConfirmModal__dialog}
                    role="dialog"
                >
                    <button
                        aria-label={labels.close}
                        className={styles.deleteConfirmModal__close}
                        disabled={isDeleting}
                        type="button"
                        onClick={onClose}
                    />

                    <h3 className={styles.deleteConfirmModal__title} id={titleId}>
                        {title}
                    </h3>

                    <p className={styles.deleteConfirmModal__description}>{labels.description}</p>

                    <p className={styles.deleteConfirmModal__itemName}>{itemTitle}</p>

                    <div className={styles.deleteConfirmModal__actions}>
                        <Button disabled={isDeleting} variant="plain" onClick={onClose}>
                            {labels.cancel}
                        </Button>

                        <Button
                            disabled={isDeleting}
                            onClick={() => {
                                void onConfirm();
                            }}
                        >
                            {labels.confirm}
                        </Button>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
}
