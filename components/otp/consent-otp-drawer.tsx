import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import {
    Actionsheet,
    ActionsheetBackdrop,
    ActionsheetContent,
    ActionsheetDragIndicator,
    ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { ACCENT_COLORS } from '@/constants/theme';
import { useMessage } from '@/context/MessageContext';
import {
    initTransactionConsent,
    verifyTransactionConsent,
    type ConsentHolder,
    type ConsentTransactionType,
} from '@/api/consent';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    transactionType: ConsentTransactionType;
    investorId: string;
    orderId?: string;
    uniqueBundleOrderId?: string;
    snapshot?: Record<string, any>;
    onVerified: (consentId: string) => void;
    title?: string;
};

type HolderState = {
    code: string;
    verifying: boolean;
    verified: boolean;
    error: string | null;
};

const initHolderState = (): HolderState => ({ code: '', verifying: false, verified: false, error: null });

const RESEND_COOLDOWN_SECONDS = 30;

export function ConsentOtpDrawer({
    isOpen,
    onClose,
    transactionType,
    investorId,
    orderId,
    uniqueBundleOrderId,
    snapshot,
    onVerified,
    title,
}: Props) {
    const { showMessage } = useMessage();

    const [initializing, setInitializing] = useState(false);
    const [consentId, setConsentId] = useState<string | null>(null);
    const [holders, setHolders] = useState<ConsentHolder[]>([]);
    const [holderStates, setHolderStates] = useState<Record<string, HolderState>>({});
    const [expiresIn, setExpiresIn] = useState<number>(0);
    const [resendCooldown, setResendCooldown] = useState<number>(0);
    const [expired, setExpired] = useState(false);

    const sendInFlightRef = useRef(false);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const resendRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const clearTimers = () => {
        if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
        if (resendRef.current) { clearInterval(resendRef.current); resendRef.current = null; }
    };

    const resetState = useCallback(() => {
        clearTimers();
        setInitializing(false);
        setConsentId(null);
        setHolders([]);
        setHolderStates({});
        setExpiresIn(0);
        setResendCooldown(0);
        setExpired(false);
    }, []);

    const startExpiryTimer = (seconds: number) => {
        if (timerRef.current) clearInterval(timerRef.current);
        setExpiresIn(seconds);
        setExpired(false);
        timerRef.current = setInterval(() => {
            setExpiresIn((s) => {
                if (s <= 1) {
                    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
                    setExpired(true);
                    return 0;
                }
                return s - 1;
            });
        }, 1000);
    };

    const startResendCooldown = () => {
        if (resendRef.current) clearInterval(resendRef.current);
        setResendCooldown(RESEND_COOLDOWN_SECONDS);
        resendRef.current = setInterval(() => {
            setResendCooldown((c) => {
                if (c <= 1) {
                    if (resendRef.current) { clearInterval(resendRef.current); resendRef.current = null; }
                    return 0;
                }
                return c - 1;
            });
        }, 1000);
    };

    const sendCode = useCallback(async () => {
        if (sendInFlightRef.current) return;
        sendInFlightRef.current = true;
        setInitializing(true);
        try {
            const resp = await initTransactionConsent({
                transactionType,
                investorId,
                ...(orderId ? { orderId } : {}),
                ...(uniqueBundleOrderId ? { uniqueBundleOrderId } : {}),
                ...(snapshot ? { snapshot } : {}),
            });
            const { consentId: cid, holders: hs, expiresInSeconds } = resp.consent;
            setConsentId(cid);
            setHolders(hs);
            const initial: Record<string, HolderState> = {};
            hs.forEach((h) => { initial[h.holderId] = initHolderState(); });
            setHolderStates(initial);
            startExpiryTimer(expiresInSeconds);
            startResendCooldown();
        } catch (err: any) {
            showMessage({ type: 'error', message: err?.message || 'Failed to send consent code' });
        } finally {
            sendInFlightRef.current = false;
            setInitializing(false);
        }
    }, [transactionType, investorId, orderId, uniqueBundleOrderId, snapshot, initializing, showMessage]);

    // Auto-init on open
    useEffect(() => {
        if (isOpen && !consentId && !initializing) {
            sendCode();
        }
        if (!isOpen) {
            resetState();
        }
        return () => {
            if (!isOpen) clearTimers();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    useEffect(() => () => clearTimers(), []);

    const setHolderField = (holderId: string, patch: Partial<HolderState>) => {
        setHolderStates((prev) => ({ ...prev, [holderId]: { ...(prev[holderId] ?? initHolderState()), ...patch } }));
    };

    const handleVerify = async (holder: ConsentHolder) => {
        if (!consentId) return;
        const st = holderStates[holder.holderId];
        if (!st || st.code.length !== 6 || st.verifying || st.verified) return;
        setHolderField(holder.holderId, { verifying: true, error: null });
        try {
            const resp = await verifyTransactionConsent({
                consentId,
                holderId: holder.holderId,
                code: st.code,
            });
            setHolderField(holder.holderId, { verifying: false, verified: true, error: null });
            if (resp.consent.allVerified) {
                clearTimers();
                onVerified(consentId);
            }
        } catch (err: any) {
            const msg = err?.message || 'Verification failed';
            setHolderField(holder.holderId, { verifying: false, error: msg });
            // On backend-declared expiry or lockout, close the fresh state so a new attempt starts clean
            const lower = msg.toLowerCase();
            if (lower.includes('expired') || lower.includes('cancelled') || lower.includes('too many')) {
                setExpired(true);
                clearTimers();
            }
        }
    };

    const handleResend = () => {
        if (resendCooldown > 0 || initializing) return;
        // Fresh init → new consentId, fresh codes
        setConsentId(null);
        setHolders([]);
        setHolderStates({});
        sendCode();
    };

    const formatMMSS = (secs: number) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const titleText = title ?? 'Confirm with OTP';

    return (
        <Actionsheet isOpen={isOpen} onClose={onClose}>
            <ActionsheetBackdrop />
            <ActionsheetContent style={styles.sheet}>
                <ActionsheetDragIndicatorWrapper>
                    <ActionsheetDragIndicator />
                </ActionsheetDragIndicatorWrapper>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 24 : 0}
                    style={styles.avoider}
                >

                <View style={styles.header}>
                    <Text style={styles.title}>{titleText}</Text>
                    <Text style={styles.subtitle}>
                        Enter the 6-digit code sent to your registered mobile and email to confirm this transaction.
                    </Text>
                </View>

                {initializing && !consentId ? (
                    <View style={styles.loadingBlock}>
                        <ActivityIndicator color={ACCENT_COLORS.finhite_blue} />
                        <Text style={styles.loadingText}>Sending code...</Text>
                    </View>
                ) : null}

                {consentId && holders.map((holder) => {
                    const st = holderStates[holder.holderId] ?? initHolderState();
                    const canVerify = st.code.length === 6 && !st.verifying && !st.verified && !expired;

                    return (
                        <View key={holder.holderId} style={styles.holderCard}>
                            <View style={styles.destBlock}>
                                <Text style={styles.destLabel}>Code sent to</Text>
                                <View style={styles.destValues}>
                                    {holder.phoneDelivered ? (
                                        <Text style={styles.destValue}>SMS · {holder.maskedPhone}</Text>
                                    ) : null}
                                    {holder.emailDelivered ? (
                                        <Text style={styles.destValue}>Email · {holder.maskedEmail}</Text>
                                    ) : null}
                                </View>
                            </View>

                            {st.verified ? (
                                <View style={styles.verifiedRow}>
                                    <ShieldCheck color="#059669" size={16} />
                                    <Text style={styles.verifiedText}>Verified</Text>
                                </View>
                            ) : (
                                <>
                                    <View style={styles.inputWrap}>
                                    <FloatingLabelInput
                                        label="Enter 6-digit code"
                                        value={st.code}
                                        onChangeText={(v: string) =>
                                            setHolderField(holder.holderId, {
                                                code: v.replace(/[^0-9]/g, '').slice(0, 6),
                                                error: null,
                                            })
                                        }
                                        keyboardType="number-pad"
                                        placeholder="123456"
                                        maxLength={6}
                                        editable={!st.verifying && !expired}
                                    />
                                    </View>
                                    <TouchableOpacity
                                        activeOpacity={0.85}
                                        disabled={!canVerify}
                                        onPress={() => handleVerify(holder)}
                                        style={[styles.verifyBtn, !canVerify && styles.verifyBtnDisabled]}
                                    >
                                        {st.verifying ? (
                                            <ActivityIndicator color="#ffffff" size="small" />
                                        ) : (
                                            <Text style={styles.verifyBtnText}>Verify</Text>
                                        )}
                                    </TouchableOpacity>
                                    {st.error ? <Text style={styles.errorText}>{st.error}</Text> : null}
                                </>
                            )}
                        </View>
                    );
                })}

                {consentId ? (
                    <View style={styles.footer}>
                        <Text style={styles.timerText}>
                            {expired
                                ? 'Code expired. Request a new one.'
                                : `Code expires in ${formatMMSS(expiresIn)}`}
                        </Text>
                        <Pressable
                            onPress={handleResend}
                            disabled={resendCooldown > 0 && !expired}
                            hitSlop={8}
                        >
                            <Text
                                style={[
                                    styles.resendText,
                                    (resendCooldown > 0 && !expired) && styles.resendTextDisabled,
                                ]}
                            >
                                {resendCooldown > 0 && !expired
                                    ? `Resend in ${resendCooldown}s`
                                    : 'Resend code'}
                            </Text>
                        </Pressable>
                    </View>
                ) : null}
                </KeyboardAvoidingView>
            </ActionsheetContent>
        </Actionsheet>
    );
}

const styles = StyleSheet.create({
    sheet: {
        paddingHorizontal: 20,
        paddingTop: 8,
        paddingBottom: 24,
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        width: '100%',
    },
    avoider: {
        width: '100%',
        alignSelf: 'stretch',
    },
    header: {
        width: '100%',
        alignSelf: 'stretch',
        marginTop: 8,
        marginBottom: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        fontSize: 13,
        color: '#64748b',
        marginTop: 6,
        lineHeight: 18,
    },
    loadingBlock: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 24,
        justifyContent: 'center',
        width: '100%',
        alignSelf: 'stretch',
    },
    loadingText: {
        color: '#64748b',
        fontSize: 13,
    },
    holderCard: {
        width: '100%',
        alignSelf: 'stretch',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 16,
        padding: 16,
        gap: 14,
        marginTop: 8,
    },
    destBlock: {
        width: '100%',
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 12,
        gap: 4,
    },
    destLabel: {
        fontSize: 11,
        color: '#94a3b8',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.4,
    },
    destValues: {
        gap: 2,
    },
    destValue: {
        fontSize: 13,
        color: '#0f172a',
        fontWeight: '600',
    },
    inputWrap: {
        width: '100%',
        alignSelf: 'stretch',
    },
    verifyBtn: {
        width: '100%',
        alignSelf: 'stretch',
        backgroundColor: ACCENT_COLORS.finhite_blue,
        borderRadius: 999,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    verifyBtnDisabled: {
        backgroundColor: '#94a3b8',
    },
    verifyBtnText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 15,
    },
    errorText: {
        color: '#dc2626',
        fontSize: 12,
        marginLeft: 4,
    },
    verifiedRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    verifiedText: {
        color: '#059669',
        fontWeight: '700',
        fontSize: 13,
    },
    footer: {
        width: '100%',
        alignSelf: 'stretch',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
        paddingHorizontal: 4,
    },
    timerText: {
        fontSize: 12,
        color: '#64748b',
    },
    resendText: {
        fontSize: 13,
        color: ACCENT_COLORS.finhite_blue,
        fontWeight: '700',
    },
    resendTextDisabled: {
        color: '#94a3b8',
    },
});

export default ConsentOtpDrawer;
