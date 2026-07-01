import DOMPurify from 'isomorphic-dompurify';

export function sanitizeHtml(html: string) {
    return DOMPurify.sanitize(html, {
        ALLOWED_TAGS: [
            'p',
            'br',
            'strong',
            'b',
            'em',
            'i',
            'u',
            's',
            'blockquote',
            'ul',
            'ol',
            'li',
            'a',
        ],
        ALLOWED_ATTR: ['href', 'target', 'rel'],
    });
}
