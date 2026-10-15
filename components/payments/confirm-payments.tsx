import { CONSENT_TYPE, COLLECTION_OUTCOME, PURCHASE_OUTCOME, PAYMENT_ACTION, PAYMENT_STEP_ID, PAYMENT_STEP_STATUS } from '@/enums/payment';
import { ORDER_TYPE } from '@/constants/fund';
import { CART_ITEM_TYPE } from '@/constants/cart';
import { SIP_PLAN_STATUS } from '@/enums/funds';
import { useIsFocused } from '@react-navigation/native';
import { LumpsumProcessingSteps, type LumpsumStep } from './lumpsum-processing-steps';
import { updateSIPOrderConsent } from '@/api/fund';
import { resolvePaymentAttempt } from '@/api/payment-lifecycle';
import { ConsentOtpDrawer } from '@/components/otp/consent-otp-drawer';
import { Button, ButtonText } from '@/components/ui/button';
import { Surface } from '@/components/ui/surface';
import { Text } from '@/components/ui/text';
import constants from '@/constants/constants';
import { useMessage } from '@/context/MessageContext';
import { usePaymentFlow } from '@/hooks/use-payment-flow';
import { useCartStore, type CartItem } from '@/stores/cart-store';
import axios from '@/utils/axios';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

type Props = { orderId: string };

export const ConfirmPayments: React.FC<Props> = ({ orderId }) => {
    const router = useRouter();
    const isFocused = useIsFocused();
    const autoConsentOpened = useRef(new Set<string>());
    const params = useLocalSearchParams<{ attempt?: string; paymentCompleted?: string }>();
    const [resolvedOrderId, setResolvedOrderId] = useState(orderId || '');
    const [returnError, setReturnError] = useState<string | null>(null);
    const [consentOpen, setConsentOpen] = useState(false);
    const [sipBusy, setSipBusy] = useState(false);
    const { showMessage } = useMessage();
    const flow = usePaymentFlow(resolvedOrderId);
    const snapshot = flow.snapshot;
    const isSIP = snapshot?.investmentType === ORDER_TYPE.SIP;
    const executionFailed = snapshot?.purchaseStatus === PURCHASE_OUTCOME.FAILED;
    const executionPartial = snapshot?.purchaseStatus === PURCHASE_OUTCOME.PARTIAL;
    const collectionFailed = snapshot?.collectionOutcome === COLLECTION_OUTCOME.FAILED;
    const isGroup = /^(CART-ORD-|BUNDLE-ORD-)/.test(resolvedOrderId) || Boolean(snapshot && snapshot.items.length > 1);
    const sipActive = isSIP && snapshot.items.length > 0 && snapshot.items.every(item => [SIP_PLAN_STATUS.ACTIVE, SIP_PLAN_STATUS.COMPLETED].some(value => value === (item.planStatus || '')));

    useEffect(() => { if (orderId) setResolvedOrderId(orderId); }, [orderId]);
    useEffect(() => { setConsentOpen(false); }, [resolvedOrderId]);
    useEffect(() => { if (!isFocused) setConsentOpen(false); }, [isFocused]);
    useEffect(() => {
        let active = true;
        if (params.attempt) {
            resolvePaymentAttempt(params.attempt).then(result => {
                if (active) { setResolvedOrderId(result.orderId); setReturnError(null); }
            }).catch(() => { if (active) setReturnError('Open your saved order to check the payment.'); });
        } else if (!orderId) setReturnError('Open your saved order to check the payment.');
        return () => { active = false; };
    }, [params.attempt, orderId]);
    useEffect(() => {
        if (params.attempt || params.paymentCompleted) flow.dismissBrowser();
    }, [params.attempt, params.paymentCompleted, flow.dismissBrowser]);

    // Open once per checkout when the server allows consent. Polling and dismissing
    // the drawer must not automatically send another OTP.
    useEffect(() => {
        if (!isFocused || !snapshot || snapshot.requiresReview || snapshot.verificationPending ||
            snapshot.isConsentUpdated || !snapshot.allowedActions.includes(PAYMENT_ACTION.CONSENT) || flow.busy || sipBusy) return;
        const key = `${snapshot.investorId}:${snapshot.orderId}`;
        if (autoConsentOpened.current.has(key)) return;
        autoConsentOpened.current.add(key);
        setConsentOpen(true);
    }, [isFocused, snapshot, flow.busy, sipBusy]);

    const title = !snapshot ? 'Checking your order'
        : executionPartial ? isSIP ? 'Some SIPs need attention' : 'Some investments need attention'
        : executionFailed ? isSIP ? 'SIP setup needs attention' : 'Investment needs attention'
        : isSIP ? sipActive ? 'SIP active' : 'Complete your SIP setup'
        : snapshot.purchaseStatus === PURCHASE_OUTCOME.COMPLETED ? 'Investment completed'
        : snapshot.collectionOutcome === COLLECTION_OUTCOME.RECEIVED ? 'Payment received'
        : collectionFailed ? 'Payment needs attention'
        : snapshot.collectionOutcome === COLLECTION_OUTCOME.NOT_STARTED ? 'Complete your investment'
        : 'Waiting for payment confirmation';
    const description = !snapshot ? 'Your order is saved while we check its status.'
        : executionPartial ? 'Some funds failed or were cancelled. Review each status below; other funds may still be processing.'
        : executionFailed ? isSIP ? 'Your SIP failed or was cancelled. Review its status in your orders.'
            : snapshot.collectionOutcome === COLLECTION_OUTCOME.RECEIVED ? 'Payment was received, but the investment failed or was cancelled. Check your orders for updates before paying again.'
            : snapshot.errorReason || 'Your investment failed or was cancelled. Check the latest status and available actions below.'
        : isSIP ? sipActive ? 'Installments will follow your approved schedule.' : 'Verify consent to activate your SIP. We will update its status here.'
        : snapshot.collectionOutcome === COLLECTION_OUTCOME.RECEIVED ? 'Your investment is processing. You can safely return to your orders.'
        : collectionFailed ? snapshot.errorReason || 'Check the latest status before retrying.'
        : snapshot.collectionOutcome === COLLECTION_OUTCOME.NOT_STARTED ? snapshot.isReviewCompleted ? 'Verify consent to continue to payment.' : 'Your funds are being reviewed. You can return later.'
        : 'Closing the browser does not cancel a payment. Check its status or resume the existing payment.';

    const acceptSelection = async () => {
        setSipBusy(true);
        try {
            await axios.api.post('/purchase/accept-selection', { orderId: resolvedOrderId, amount: snapshot?.amount, orderIds: snapshot?.checkoutItems?.filter(item => item.orderId).map(item => item.orderId) });
            const cart = useCartStore.getState();
            if (cart.pendingCheckout === resolvedOrderId && cart.investorId === snapshot?.investorId) {
                const result = snapshot.checkoutItems || [];
                const remaining: CartItem[] = cart.items.flatMap(item => {
                    const children = result.filter(child => child.sourceItemId === item.itemId);
                    if (!children.length) return [item];
                    return children.filter(child => !child.orderId).map((child, i) => ({ ...item,
                        itemId: item.itemId + ':remaining:' + i, type: CART_ITEM_TYPE.FUND,
                        isin: child.isin, amount: child.amount, displayName: child.isin,
                    } as CartItem));
                });
                useCartStore.setState({ items: remaining, pendingCheckout: null,
                    ...(remaining.length ? {} : { mode: null, investorId: null }) });
            }
            flow.refresh();
        } catch (err: any) { showMessage({ type: 'error', message: err.response?.data?.message || 'Unable to accept selection. Check status.' }); }
        finally { setSipBusy(false); }
    };

    const verified = async (consentId: string) => {
        setConsentOpen(false);
        if (!isSIP) { await flow.pay(consentId); return; }
        setSipBusy(true);
        try {
            await updateSIPOrderConsent({ orderId: resolvedOrderId, consentId });
            flow.refresh();
        } catch (error: any) { showMessage({ type: 'error', message: error.message || 'SIP confirmation is pending. Check status.' }); }
        finally { setSipBusy(false); }
    };
    const actions = snapshot?.allowedActions || [];
    const disabled = flow.busy || sipBusy;
    const reviewDone = Boolean(snapshot && !snapshot.requiresReview && (snapshot.isConsentUpdated || (isSIP
        ? snapshot.items.length > 0 && snapshot.items.every(item => [SIP_PLAN_STATUS.REVIEW_COMPLETED, SIP_PLAN_STATUS.CONFIRMED, SIP_PLAN_STATUS.SUBMITTED, SIP_PLAN_STATUS.ACTIVE, SIP_PLAN_STATUS.COMPLETED].some(value => value === (item.planStatus || '')))
        : snapshot.isReviewCompleted || snapshot.isConsentUpdated || snapshot.collectionOutcome !== COLLECTION_OUTCOME.NOT_STARTED)));
    const consentDone = Boolean(snapshot?.isConsentUpdated);
    const collectionReceived = snapshot?.collectionOutcome === COLLECTION_OUTCOME.RECEIVED;
    const investmentComplete = snapshot?.purchaseStatus === PURCHASE_OUTCOME.COMPLETED;
    const steps: LumpsumStep[] = isSIP ? [
        { id: PAYMENT_STEP_ID.CONFIRM, title: 'Reviewing SIP', subtitle: 'Checking your funds and installment schedule.', status: reviewDone ? PAYMENT_STEP_STATUS.DONE : executionFailed || executionPartial ? PAYMENT_STEP_STATUS.FAILED : PAYMENT_STEP_STATUS.ACTIVE },
        { id: PAYMENT_STEP_ID.PAYMENT, title: 'Confirming consent', subtitle: consentDone ? 'Your consent is verified.' : 'Enter the OTP sent to your registered mobile and email.', status: consentDone ? PAYMENT_STEP_STATUS.DONE : executionFailed || executionPartial ? PAYMENT_STEP_STATUS.PENDING : reviewDone ? PAYMENT_STEP_STATUS.ACTIVE : PAYMENT_STEP_STATUS.PENDING },
        { id: PAYMENT_STEP_ID.FINALIZE, title: 'Activating SIP', subtitle: sipActive ? 'Your SIP schedule is active.' : executionFailed || executionPartial ? 'Review the failed or cancelled SIPs below.' : 'Waiting for confirmation of your SIP setup.', status: sipActive ? PAYMENT_STEP_STATUS.DONE : executionFailed || executionPartial ? PAYMENT_STEP_STATUS.FAILED : consentDone ? PAYMENT_STEP_STATUS.ACTIVE : PAYMENT_STEP_STATUS.PENDING },
    ] : [
        { id: PAYMENT_STEP_ID.CONFIRM, title: 'Confirming order', subtitle: consentDone ? 'Your order and consent are confirmed.' : `Preparing ${constants.CURRENCY_SYMBOL}${snapshot?.amount.toFixed(2) || '0.00'} investment and verifying consent.`, status: consentDone ? PAYMENT_STEP_STATUS.DONE : executionFailed ? PAYMENT_STEP_STATUS.FAILED : PAYMENT_STEP_STATUS.ACTIVE },
        { id: PAYMENT_STEP_ID.PAYMENT, title: 'Processing UPI payment', subtitle: collectionReceived ? 'Your payment has been received.' : snapshot?.collectionOutcome === COLLECTION_OUTCOME.FAILED ? 'Payment needs attention. Check its status below.' : 'Complete the UPI request in your browser.', status: collectionReceived ? PAYMENT_STEP_STATUS.DONE : collectionFailed ? PAYMENT_STEP_STATUS.FAILED : executionFailed ? PAYMENT_STEP_STATUS.PENDING : consentDone ? PAYMENT_STEP_STATUS.ACTIVE : PAYMENT_STEP_STATUS.PENDING },
        { id: PAYMENT_STEP_ID.FINALIZE, title: 'Finalizing investment', subtitle: investmentComplete ? 'Your investment is confirmed.' : executionFailed || executionPartial ? 'Review the failed or cancelled investments below.' : 'Waiting for allotment confirmation from the AMC.', status: investmentComplete ? PAYMENT_STEP_STATUS.DONE : executionFailed || executionPartial ? PAYMENT_STEP_STATUS.FAILED : collectionReceived ? PAYMENT_STEP_STATUS.ACTIVE : PAYMENT_STEP_STATUS.PENDING },
    ];
    return <View>
        <LumpsumProcessingSteps steps={steps} title={title} subtitle={description} />
        <Surface className="p-5">
        <View style={{ gap: 16 }}>
            {snapshot ? <Text>{constants.CURRENCY_SYMBOL}{snapshot.amount.toFixed(2)}</Text> : null}
            {(flow.checking || disabled) && <ActivityIndicator accessibilityLabel="Checking payment" />}
            {(returnError || flow.error) && <Text accessibilityRole="alert">{returnError || flow.error}</Text>}
            {snapshot?.requiresReview && <View style={{ gap: 8 }}>
                <Text style={{ fontWeight: '700' }}>Review available funds</Text>
                <Text>Continue only if you accept this selection and the revised total shown above. Unavailable funds will not be charged.</Text>
                {snapshot.checkoutItems?.map((item, i) => <Text key={item.sourceItemId + ':' + i}>
                    {item.isin} | {constants.CURRENCY_SYMBOL}{item.amount.toFixed(2)} | {item.orderId ? 'Available' : 'Unavailable / verifying'}
                </Text>)}
                {actions.includes(PAYMENT_ACTION.ACCEPT_SELECTION) && <Button isDisabled={disabled} onPress={acceptSelection}><ButtonText>Accept available funds</ButtonText></Button>}
            </View>}
            {snapshot?.items.length ? snapshot.items.map(item => <Text key={item.orderId}>
                {constants.CURRENCY_SYMBOL}{item.amount.toFixed(2)} | {(item.planStatus || item.status).replaceAll('_', ' ')}
            </Text>) : null}
            {actions.includes(PAYMENT_ACTION.CONSENT) && <Button isDisabled={disabled} onPress={() => setConsentOpen(true)}><ButtonText>Verify consent</ButtonText></Button>}
            {actions.includes(PAYMENT_ACTION.PAY) && <Button isDisabled={disabled} onPress={() => void flow.pay()}><ButtonText>Continue to payment</ButtonText></Button>}
            {actions.includes(PAYMENT_ACTION.RESUME) && <Button isDisabled={disabled} onPress={() => void flow.pay()}><ButtonText>Resume payment</ButtonText></Button>}
            {actions.includes(PAYMENT_ACTION.RETRY) && <Button isDisabled={disabled} onPress={() => void flow.pay(undefined, true)}><ButtonText>Retry payment</ButtonText></Button>}
            {!!resolvedOrderId && <Button variant="outline" isDisabled={flow.checking || disabled} onPress={flow.refresh}><ButtonText>Check status</ButtonText></Button>}
            <Button variant="outline" onPress={() => router.replace(isSIP ? '/(orders)/(sip)/sip-list' : '/(orders)/pending-orders-list')}><ButtonText>Return to orders</ButtonText></Button>
        </View>
        </Surface>
        {snapshot && <ConsentOtpDrawer key={`${snapshot.investorId}:${snapshot.orderId}`} isOpen={consentOpen && isFocused} onClose={() => setConsentOpen(false)}
            transactionType={isSIP ? CONSENT_TYPE.SIP : CONSENT_TYPE.PURCHASE} investorId={snapshot.investorId}
            {...(isGroup ? { uniqueBundleOrderId: resolvedOrderId } : { orderId: resolvedOrderId })}
            snapshot={{ amount: snapshot.amount, orderIds: snapshot.items.map(item => item.orderId) }}
            onVerified={verified} title={isSIP ? 'Confirm SIP with OTP' : 'Confirm investment with OTP'} />}
    </View>;
};
export default ConfirmPayments;
