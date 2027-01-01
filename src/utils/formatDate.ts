// Formats a 'YYYY-MM-DD' string as e.g. "Mon 11 Jan 2027" .
export function formatDate(isoDate: string): string {
    //Adding T00:00:00 makes the browser read it as local time,
    // so the date never shifts by a day because of time zones.
    const date = new Date(`${isoDate}T00:00:00`);

    return date.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}