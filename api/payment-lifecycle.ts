import axios from '@/utils/axios';
import storage from '@/utils/storage';
import * as Crypto from 'expo-crypto';

import type { PaymentSnapshot } from '@/types/payment';


const inflight = new Map<string, Promise<any>>();
/** Retain the same key after a timeout, including across process death. */
export async function investmentMutation<T = any>(path: string, payload: unknown): Promise<T> {
    const fingerprint = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${path}:${JSON.stringify(payload)}`);
    const existing = inflight.get(fingerprint);
    if (existing) return existing;
    const request = (async () => {
        const storageKey = `investment-request:${fingerprint}`;
        let key = await storage.getItem<string>(storageKey);
        if (!key) {
            key = Crypto.randomUUID();
            // Failure to persist blocks submission: resuming must not generate a new charge.
            await storage.setItem(storageKey, key);
        }
        let response;
        try { response = await axios.api.post<T>(path, payload, { headers: { 'Idempotency-Key': key } }); }
        catch (error: any) {
            // Definitive validation/auth failures submitted no investment; timeouts and conflicts retain the key.
            if ([400, 401, 403, 404, 422].includes(error.response?.status)) await storage.removeItem(storageKey);
            throw error;
        }
        if (!(response.data as any)?.requiresVerification) await storage.removeItem(storageKey);
        return response.data;
    })();
    inflight.set(fingerprint, request);
    try { return await request; }
    finally { inflight.delete(fingerprint); }
}

export async function fetchPaymentSnapshot(orderId: string, reconcile = false): Promise<PaymentSnapshot> {
    const response = reconcile
        ? await axios.api.post<PaymentSnapshot>('/purchase/reconcile', { orderId })
        : await axios.api.get<PaymentSnapshot>(`/fetch/order/status/${encodeURIComponent(orderId)}`);
    return response.data;
}

export async function resolvePaymentAttempt(attempt: string): Promise<PaymentSnapshot> {
    return (await axios.api.get<PaymentSnapshot>(`/purchase/attempt/${encodeURIComponent(attempt)}`)).data;
}
