export type AllocationStatus = {
    isAwaitingUnitsAllocation?: boolean;
    scheduledOn?: string | null;
};

export function scheduledProcessingText(scheduledOn?: string | null): string {
    if (!scheduledOn || !/^\d{4}-\d{2}-\d{2}$/.test(scheduledOn)) return 'Scheduled processing date not yet available';
    const date = new Date(scheduledOn + 'T00:00:00.000Z');
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== scheduledOn) return 'Scheduled processing date not yet available';
    return 'Scheduled processing date: ' + date.toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
    });
}

export function paymentAcknowledged(status: { isOrderComplete?: boolean; isPaymentSuccess?: boolean; isAwaitingUnitsAllocation?: boolean }) {
    return Boolean(status.isOrderComplete || status.isPaymentSuccess || status.isAwaitingUnitsAllocation);
}
