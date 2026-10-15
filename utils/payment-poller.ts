import type { PaymentSnapshot } from '../types/payment';
import { COLLECTION_OUTCOME, PURCHASE_OUTCOME } from '../enums/payment';

type PollResult = Partial<Pick<PaymentSnapshot, 'purchaseStatus' | 'collectionOutcome'>> | undefined;
type Options = {
    check: () => Promise<PollResult>;
    active: () => boolean;
    now?: () => number;
    schedule?: (callback: () => void, delay: number) => ReturnType<typeof setTimeout>;
    cancel?: (timer: ReturnType<typeof setTimeout>) => void;
};

/** One bounded run per explicit refresh/foreground event; stale runs cannot reschedule. */
export function createPaymentPoller({ check, active, now = Date.now, schedule = setTimeout, cancel = clearTimeout }: Options) {
    let generation = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = () => { generation++; if (timer !== undefined) cancel(timer); timer = undefined; };
    const start = () => {
        stop();
        const current = generation;
        const deadline = now() + 60000;
        const tick = async () => {
            const result = await check();
            if (generation !== current || !active()) return;
            if ([PURCHASE_OUTCOME.COMPLETED, PURCHASE_OUTCOME.FAILED].some(value => value === (result?.purchaseStatus || '')) || result?.collectionOutcome === COLLECTION_OUTCOME.FAILED) return;
            if (now() < deadline) timer = schedule(() => { void tick(); }, 3000);
        };
        void tick();
    };
    return { start, stop };
}
