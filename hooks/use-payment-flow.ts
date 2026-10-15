import { COLLECTION_OUTCOME, PURCHASE_OUTCOME, PAYMENT_METHODS } from '@/enums/payment';
import { fetchPaymentSnapshot, investmentMutation } from '@/api/payment-lifecycle';
import type { PaymentSnapshot } from '@/types/payment';
import { OrderConsentUpdation, retryMFPurchase } from '@/api/purchase';
import { createPaymentPoller } from '@/utils/payment-poller';
import storage from '@/utils/storage';
import NetInfo from '@react-native-community/netinfo';
import { useQueryClient } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

export function usePaymentFlow(orderId: string) {
    const queryClient = useQueryClient();
    const [snapshot, setSnapshot] = useState<PaymentSnapshot | null>(null);
    const [busy, setBusy] = useState(false);
    const [checking, setChecking] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const mounted = useRef(false);
    const lock = useRef(false);
    const checkLock = useRef(false);
    const lastOutcome = useRef('');
    const activeOrder = useRef(orderId);
    activeOrder.current = orderId;

    const refresh = useCallback(async (reconcile = true) => {
        if (!orderId || checkLock.current) return;
        checkLock.current = true;
        if (mounted.current) setChecking(true);
        try {
            const next = await fetchPaymentSnapshot(orderId, reconcile);
            if (!mounted.current || activeOrder.current !== orderId) return;
            setSnapshot(next);
            setError(null);
            await storage.setItem(`payment-flow:${next.investorId}:${orderId}`, {
                orderId, investorId: next.investorId, attemptId: next.attemptId,
                investmentType: next.investmentType, bundleId: next.bundleId,
            });
            const outcome = `${orderId}:${next.collectionOutcome}:${next.purchaseStatus}`;
            if (lastOutcome.current !== outcome && ([COLLECTION_OUTCOME.RECEIVED, COLLECTION_OUTCOME.FAILED].some(value => value === (next.collectionOutcome)) || [PURCHASE_OUTCOME.COMPLETED, PURCHASE_OUTCOME.FAILED, PURCHASE_OUTCOME.PARTIAL].some(value => value === (next.purchaseStatus)))) {
                void queryClient.invalidateQueries();
            }
            lastOutcome.current = outcome;
            return next;
        } catch (err: any) {
            if (mounted.current) setError(err.response?.data?.message || 'Unable to check right now. Your order is saved.');
        } finally {
            checkLock.current = false;
            if (mounted.current) setChecking(false);
        }
    }, [orderId, queryClient]);

    const poller = useMemo(() => createPaymentPoller({
        check: () => refresh(true),
        active: () => mounted.current && AppState.currentState === 'active',
    }), [refresh]);
    const startChecking = poller.start;
    const stop = poller.stop;

    useEffect(() => {
        mounted.current = true;
        setSnapshot(null);
        return () => { mounted.current = false; stop(); };
    }, [orderId, stop]);

    useFocusEffect(useCallback(() => { startChecking(); return stop; }, [startChecking, stop]));
    useEffect(() => {
        const listener = AppState.addEventListener('change', state => state === 'active' ? startChecking() : stop());
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isConnected && AppState.currentState === 'active') startChecking();
        });
        return () => { listener.remove(); unsubscribe(); };
    }, [startChecking, stop]);

    const pay = useCallback(async (consentId?: string, retry = false) => {
        if (lock.current || !orderId) return;
        lock.current = true;
        setBusy(true);
        setError(null);
        try {
            if (consentId) await OrderConsentUpdation({ orderId, consentId });
            if (retry) await retryMFPurchase({ orderId });
            const result = await investmentMutation<PaymentSnapshot & { tokenUrl?: string }>('/purchase/payment', { orderId, paymentMethod: PAYMENT_METHODS.UPI });
            if (!mounted.current) return;
            setSnapshot(result);
            await storage.setItem(`payment-flow:${result.investorId}:${orderId}`, {
                orderId, investorId: result.investorId, attemptId: result.attemptId,
                investmentType: result.investmentType, bundleId: result.bundleId,
            });
            // A browser result (including Android's "opened") is never a payment result.
            if (result.tokenUrl) await WebBrowser.openBrowserAsync(result.tokenUrl);
        } catch (err: any) {
            if (mounted.current) setError(err.response?.data?.message || err.message || 'Payment is saved. Check its status before trying again.');
        } finally {
            lock.current = false;
            if (mounted.current) { setBusy(false); startChecking(); }
        }
    }, [orderId, startChecking]);

    const dismissBrowser = useCallback(() => {
        if (Platform.OS === 'ios') void WebBrowser.dismissBrowser().catch(() => { });
        startChecking();
    }, [startChecking]);

    return { snapshot, busy, checking, error, pay, refresh: startChecking, dismissBrowser };
}
