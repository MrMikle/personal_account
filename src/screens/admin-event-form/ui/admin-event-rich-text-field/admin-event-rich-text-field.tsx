'use client';

import { useEffect, useState } from 'react';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import { AdminEventLinkModal, type AdminEventLinkModalLabels } from '../admin-event-link-modal';

import styles from './admin-event-rich-text-field.module.scss';

type AdminEventRichTextFieldLabels = {
    blockFormat: string;
    blocks: {
        paragraph: string;
        heading3: string;
        heading4: string;
        quote: string;
    };
    buttons: {
        bold: string;
        italic: string;
        underline: string;
        strike: string;
        unorderedList: string;
        orderedList: string;
        link: string;
        removeFormat: string;
    };
    linkDialog: AdminEventLinkModalLabels;
};

type AdminEventRichTextFieldProps = {
    disabled?: boolean;
    errorMessage?: string;
    id: string;
    label: string;
    labels: AdminEventRichTextFieldLabels;
    value: string;
    onBlur?: () => void;
    onChange: (value: string) => void;
};

const BLOCK_OPTIONS = [
    {
        value: 'paragraph',
        labelKey: 'paragraph',
    },
    {
        value: 'heading3',
        labelKey: 'heading3',
    },
    {
        value: 'heading4',
        labelKey: 'heading4',
    },
    {
        value: 'blockquote',
        labelKey: 'quote',
    },
] as const;

function getNormalizedHtml(html: string) {
    if (html === '<p></p>') {
        return '';
    }

    return html;
}

export function AdminEventRichTextField({
    disabled = false,
    errorMessage,
    id,
    label,
    labels,
    value,
    onBlur,
    onChange,
}: AdminEventRichTextFieldProps) {
    const editor = useEditor({
        immediatelyRender: false,
        editable: !disabled,
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [3, 4],
                },
                link: false,
                underline: false,
            }),
            Underline,
            Link.configure({
                autolink: true,
                defaultProtocol: 'https',
                openOnClick: false,
                protocols: ['http', 'https', 'mailto'],
            }),
        ],
        content: value || '',
        editorProps: {
            attributes: {
                id,
                class: styles.adminEventRichTextField__editor,
                role: 'textbox',
                'aria-label': label,
            },
        },
        onBlur: () => {
            onBlur?.();
        },
        onUpdate: ({ editor: currentEditor }) => {
            onChange(getNormalizedHtml(currentEditor.getHTML()));
        },
    });

    const [isLinkDialogOpen, setIsLinkDialogOpen] = useState(false);
    const [linkValue, setLinkValue] = useState('');

    useEffect(() => {
        if (!editor) {
            return;
        }

        editor.setEditable(!disabled);
    }, [disabled, editor]);

    useEffect(() => {
        if (!editor) {
            return;
        }

        const currentHtml = getNormalizedHtml(editor.getHTML());
        const nextHtml = getNormalizedHtml(value || '');

        if (currentHtml !== nextHtml) {
            editor.commands.setContent(nextHtml, {
                emitUpdate: false,
            });
        }
    }, [editor, value]);

    function handleBlockChange(nextBlock: string) {
        if (!editor) {
            return;
        }

        if (nextBlock === 'paragraph') {
            editor.chain().focus().setParagraph().run();
            return;
        }

        if (nextBlock === 'heading3') {
            editor.chain().focus().toggleHeading({ level: 3 }).run();
            return;
        }

        if (nextBlock === 'heading4') {
            editor.chain().focus().toggleHeading({ level: 4 }).run();
            return;
        }

        if (nextBlock === 'blockquote') {
            editor.chain().focus().toggleBlockquote().run();
        }
    }

    function normalizeLinkHref(value: string) {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return '';
        }

        if (/^(https?:\/\/|mailto:)/i.test(trimmedValue)) {
            return trimmedValue;
        }

        return `https://${trimmedValue}`;
    }

    function handleOpenLinkDialog() {
        if (!editor || disabled) {
            return;
        }

        const href = editor.getAttributes('link').href;

        setLinkValue(typeof href === 'string' ? href : '');
        setIsLinkDialogOpen(true);
    }

    function handleCloseLinkDialog() {
        setIsLinkDialogOpen(false);
        setLinkValue('');
    }

    function handleSaveLink() {
        if (!editor) {
            return;
        }

        const href = normalizeLinkHref(linkValue);

        if (!href) {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
            handleCloseLinkDialog();
            return;
        }

        editor
            .chain()
            .focus()
            .extendMarkRange('link')
            .setLink({
                href,
                target: '_blank',
                rel: 'noopener noreferrer',
            })
            .run();

        handleCloseLinkDialog();
    }

    function handleRemoveLink() {
        if (!editor) {
            return;
        }

        editor.chain().focus().extendMarkRange('link').unsetLink().run();
        handleCloseLinkDialog();
    }

    const selectedBlock = editor?.isActive('heading', { level: 3 })
        ? 'heading3'
        : editor?.isActive('heading', { level: 4 })
          ? 'heading4'
          : editor?.isActive('blockquote')
            ? 'blockquote'
            : 'paragraph';

    return (
        <div
            className={[
                styles.adminEventRichTextField,
                errorMessage ? styles['adminEventRichTextField--error'] : null,
                disabled ? styles['adminEventRichTextField--disabled'] : null,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <label className={styles.adminEventRichTextField__label} htmlFor={id}>
                {label}
            </label>

            <div className={styles.adminEventRichTextField__control}>
                <div className={styles.adminEventRichTextField__toolbar} aria-label={label}>
                    <span
                        className={styles.adminEventRichTextField__formatIcon}
                        aria-hidden="true"
                    />

                    <select
                        aria-label={labels.blockFormat}
                        className={styles.adminEventRichTextField__blockSelect}
                        disabled={disabled || !editor}
                        value={selectedBlock}
                        onChange={(event) => handleBlockChange(event.target.value)}
                    >
                        {BLOCK_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {labels.blocks[option.labelKey]}
                            </option>
                        ))}
                    </select>

                    <div className={styles.adminEventRichTextField__toolbarGroup}>
                        <button
                            aria-label={labels.buttons.bold}
                            aria-pressed={editor?.isActive('bold') ?? false}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--bold'],
                                editor?.isActive('bold')
                                    ? styles['adminEventRichTextField__toolbarButton--active']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={() => editor?.chain().focus().toggleBold().run()}
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>

                        <button
                            aria-label={labels.buttons.italic}
                            aria-pressed={editor?.isActive('italic') ?? false}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--italic'],
                                editor?.isActive('italic')
                                    ? styles['adminEventRichTextField__toolbarButton--active']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={() => editor?.chain().focus().toggleItalic().run()}
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>

                        <button
                            aria-label={labels.buttons.underline}
                            aria-pressed={editor?.isActive('underline') ?? false}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--underline'],
                                editor?.isActive('underline')
                                    ? styles['adminEventRichTextField__toolbarButton--active']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={() => editor?.chain().focus().toggleUnderline().run()}
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>

                        <button
                            aria-label={labels.buttons.strike}
                            aria-pressed={editor?.isActive('strike') ?? false}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--strike'],
                                editor?.isActive('strike')
                                    ? styles['adminEventRichTextField__toolbarButton--active']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={() => editor?.chain().focus().toggleStrike().run()}
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>
                    </div>

                    <div
                        className={[
                            styles.adminEventRichTextField__toolbarGroup,
                            styles['adminEventRichTextField__toolbarGroup--separated'],
                        ].join(' ')}
                    >
                        <button
                            aria-label={labels.buttons.unorderedList}
                            aria-pressed={editor?.isActive('bulletList') ?? false}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--unorderedList'],
                                editor?.isActive('bulletList')
                                    ? styles['adminEventRichTextField__toolbarButton--active']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={() => editor?.chain().focus().toggleBulletList().run()}
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>

                        <button
                            aria-label={labels.buttons.orderedList}
                            aria-pressed={editor?.isActive('orderedList') ?? false}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--orderedList'],
                                editor?.isActive('orderedList')
                                    ? styles['adminEventRichTextField__toolbarButton--active']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>
                    </div>

                    <div
                        className={[
                            styles.adminEventRichTextField__toolbarGroup,
                            styles['adminEventRichTextField__toolbarGroup--separated'],
                        ].join(' ')}
                    >
                        <button
                            aria-label={labels.buttons.link}
                            aria-pressed={editor?.isActive('link') ?? false}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--link'],
                                editor?.isActive('link')
                                    ? styles['adminEventRichTextField__toolbarButton--active']
                                    : null,
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={handleOpenLinkDialog}
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>

                        <button
                            aria-label={labels.buttons.removeFormat}
                            className={[
                                styles.adminEventRichTextField__toolbarButton,
                                styles['adminEventRichTextField__toolbarButton--removeFormat'],
                            ].join(' ')}
                            disabled={disabled || !editor}
                            type="button"
                            onClick={() =>
                                editor?.chain().focus().unsetAllMarks().clearNodes().run()
                            }
                        >
                            <span
                                className={styles.adminEventRichTextField__toolbarIcon}
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </div>

                <EditorContent editor={editor} />
            </div>

            {isLinkDialogOpen && (
                <AdminEventLinkModal
                    canRemoveLink={editor?.isActive('link') ?? false}
                    labels={labels.linkDialog}
                    value={linkValue}
                    onChange={setLinkValue}
                    onClose={handleCloseLinkDialog}
                    onRemove={handleRemoveLink}
                    onSave={handleSaveLink}
                />
            )}

            {errorMessage && (
                <p className={styles.adminEventRichTextField__supportingText}>{errorMessage}</p>
            )}
        </div>
    );
}
