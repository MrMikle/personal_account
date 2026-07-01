export function isEventPeriodValid(
    dateTimeFrom: string | null,
    dateTimeTo: string | null,
): boolean {
    if (!dateTimeFrom || !dateTimeTo) {
        return true;
    }

    const fromTimestamp = new Date(dateTimeFrom).getTime();
    const toTimestamp = new Date(dateTimeTo).getTime();

    if (Number.isNaN(fromTimestamp) || Number.isNaN(toTimestamp)) {
        return false;
    }

    return toTimestamp > fromTimestamp;
}
