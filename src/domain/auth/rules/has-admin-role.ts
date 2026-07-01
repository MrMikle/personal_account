type JwtPayload = Record<string, unknown>;

const ADMIN_ROLE = 'Admin';

function decodeBase64Url(value: string): string | null {
    if (typeof globalThis.atob !== 'function') {
        return null;
    }

    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const paddedBase64 = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');

    try {
        const binary = globalThis.atob(paddedBase64);

        return decodeURIComponent(
            Array.from(binary)
                .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`)
                .join(''),
        );
    } catch {
        return null;
    }
}

function getJwtPayload(accessToken: string | null | undefined): JwtPayload | null {
    if (!accessToken) {
        return null;
    }

    const [, payloadPart] = accessToken.split('.');

    if (!payloadPart) {
        return null;
    }

    const payloadJson = decodeBase64Url(payloadPart);

    if (!payloadJson) {
        return null;
    }

    try {
        const payload = JSON.parse(payloadJson);

        if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
            return null;
        }

        return payload as JwtPayload;
    } catch {
        return null;
    }
}

export function hasAdminRole(accessToken: string | null | undefined): boolean {
    const payload = getJwtPayload(accessToken);

    return payload?.role === ADMIN_ROLE;
}
