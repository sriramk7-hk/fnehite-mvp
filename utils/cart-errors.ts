type FailedItem = { isin?: string; errors: unknown };

function getMessages(value: unknown): string[] {
    if (typeof value === 'string') return value.trim() ? [value] : [];
    if (Array.isArray(value)) return value.flatMap(getMessages);
    if (!value || typeof value !== 'object') return [];
    const error = value as { message?: unknown; field?: unknown; errors?: unknown; error?: unknown };
    const details = getMessages(error.errors ?? error.error);
    if (details.length) return details;
    if (typeof error.message !== 'string') return [];
    return [typeof error.field === 'string' ? `${error.field}: ${error.message}` : error.message];
}

export function formatCartFailures(items: FailedItem[]): string {
    return items.map((item) => {
        const message = getMessages(item.errors).join('; ') || 'Unable to create investment';
        return item.isin ? `${item.isin}: ${message}` : message;
    }).join('\n');
}
