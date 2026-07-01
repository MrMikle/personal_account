export const env = {
    apiUrl: process.env.NEXT_PUBLIC_API_URL,
    appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? 'local',
} as const;

export function getApiBaseUrl(): string {
    const apiUrl = env.apiUrl?.trim();

    if (!apiUrl) {
        throw new Error('NEXT_PUBLIC_API_URL is not defined');
    }

    return apiUrl.replace(/\/$/, '');
}
