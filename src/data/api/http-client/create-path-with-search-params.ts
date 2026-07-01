export function createPathWithSearchParams(path: string, searchParams: URLSearchParams): string {
    const queryString = searchParams.toString();

    if (!queryString) {
        return path;
    }

    const separator = path.includes('?') ? '&' : '?';

    return `${path}${separator}${queryString}`;
}
