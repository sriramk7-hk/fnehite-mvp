import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/ui/surface';
import {
    Actionsheet,
    ActionsheetBackdrop,
    ActionsheetContent,
    ActionsheetDragIndicator,
    ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { useRedemptionStore } from '@/stores/redemption-store';
import { useMembersStore } from '@/stores/membersStore';
import { createMFRedemption, completeMFRedemption } from '@/api/purchase';
import { holdingsKey } from '@/api/holdings';
import { transactionsKey } from '@/api/transactions';
import { fundKeys } from '@/api/fund';
import { useMessage } from '@/context/MessageContext';
import { formatWithCommas } from '@/utils/util';
import constants from '@/constants/constants';
import { ACCENT_COLORS } from '@/constants/theme';
import { TermsDisclosureCard } from '@/components/legal/terms-disclosure-card';
import { ConsentOtpDrawer } from '@/components/otp/consent-otp-drawer';

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

function maskAccount(accountNumber?: string) {
    if (!accountNumber || accountNumber.length <= 4) return accountNumber || '';
    return '····' + accountNumber.slice(-4);
}

function nextBusinessDay(from: Date): Date {
    const d = new Date(from);
    do { d.setDate(d.getDate() + 1); } while (d.getDay() === 0 || d.getDay() === 6);
    return d;
}

function formatShortDate(d: Date) {
    return `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' })}`;
}

export function RedeemSummaryDrawer({ isOpen, onClose }: Props) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [pendingRedemptionOrderId, setPendingRedemptionOrderId] = useState<string | null>(null);
    const [consentDrawerOpen, setConsentDrawerOpen] = useState(false);
    const { showMessage } = useMessage();

    const order = useRedemptionStore((s) => s.order);
    const clearOrder = useRedemptionStore((s) => s.clearOrder);
    const currentMember = useMembersStore((s) => s.currentMember);
    const queryClient = useQueryClient();

    const amount = order?.amount ?? 0;
    const currentNav = order?.currentNav ?? 0;
    const approxUnits = currentNav > 0 ? (amount / currentNav) : 0;
    const navDate = formatShortDate(nextBusinessDay(new Date()));
    const bankDisplay = order?.bankName && order?.accountNumber
        ? `${order.bankName} ${maskAccount(order.accountNumber)}`
        : '—';

    const handleContinue = async () => {
        if (!currentMember?.id || !order?.isin || !amount) return;
        setLoading(true);
        try {
            const result = await createMFRedemption({
                investorId: currentMember.id,
                isin: order.isin,
                amount,
                bankAccountId: order.bankAccountId,
            });

            if (!result?.orderId) throw new Error('Failed to create redemption order');

            setPendingRedemptionOrderId(String(result.orderId));
            setConsentDrawerOpen(true);
        } catch (err: any) {
            showMessage({ message: err?.message || 'Redemption failed. Please try again.', type: 'error' });
            setLoading(false);
        }
    };

    const handleConsentVerified = async (consentId: string) => {
        setConsentDrawerOpen(false);
        if (!pendingRedemptionOrderId) return;
        try {
            await completeMFRedemption({ orderId: pendingRedemptionOrderId, consentId });

            await Promise.all([
                queryClient.invalidateQueries({ queryKey: holdingsKey.holdings }),
                queryClient.invalidateQueries({ queryKey: transactionsKey.transactions }),
                queryClient.invalidateQueries({ queryKey: fundKeys.pendingOrders }),
            ]);

            clearOrder();
            showMessage({ message: 'Redemption request placed successfully', type: 'success' });
            setPendingRedemptionOrderId(null);
            onClose();
            if (router.canGoBack()) router.back();
        } catch (err: any) {
            showMessage({ message: err?.message || 'Redemption failed. Please try again.', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleConsentClose = () => {
        setConsentDrawerOpen(false);
        setLoading(false);
        // Redemption order was created at FP but never confirmed — surface a note to the user.
        if (pendingRedemptionOrderId) {
            showMessage({
                message: 'Consent not confirmed. The redemption request was not placed.',
                type: 'warning' as any,
            });
        }
        setPendingRedemptionOrderId(null);
    };

    return (
        <>
        <Actionsheet isOpen={isOpen} onClose={onClose}>
            <ActionsheetBackdrop />
            <ActionsheetContent style={styles.sheet}>
                <ActionsheetDragIndicatorWrapper>
                    <ActionsheetDragIndicator />
                </ActionsheetDragIndicatorWrapper>

                {/* Amount */}
                <View style={styles.amountBlock}>
                    <Text style={styles.amountLabel}>Amount you get</Text>
                    <View style={styles.amountRow}>
                        <Text style={styles.currency}>{constants.CURRENCY_SYMBOL}</Text>
                        <Text style={styles.amountValue} numberOfLines={1} adjustsFontSizeToFit>
                            {formatWithCommas(amount)}
                        </Text>
                        <View style={styles.approxPill}>
                            <Text style={styles.approxPillText}>Approx</Text>
                        </View>
                    </View>
                    <Text style={styles.disclaimer}>
                        The actual amount you get will be determined after the fund house declares the NAV of {navDate}.{' '}
                        <Text style={styles.readMore}>Read more</Text>
                    </Text>
                </View>

                {/* Redemption details */}
                <Surface style={styles.detailsCard}>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Redeem bank</Text>
                        <Text style={styles.detailValueBold} numberOfLines={1}>{bankDisplay}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Applicable NAV date</Text>
                        <Text style={styles.detailValue}>{navDate}</Text>
                    </View>
                    {approxUnits > 0 ? (
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>No. of units</Text>
                            <Text style={styles.detailValue}>{approxUnits.toFixed(2)}</Text>
                        </View>
                    ) : null}
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Exit load (Approx)</Text>
                        <Text style={styles.detailValue}>{constants.CURRENCY_SYMBOL}0.00</Text>
                    </View>
                </Surface>

                {/* Capital gains */}
                <Surface style={styles.detailsCard}>
                    <View style={styles.capitalGainsHeader}>
                        <Text style={styles.capitalGainsTitle}>Capital gains</Text>
                        <Text style={styles.infoIconText}>ⓘ</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>LTCG</Text>
                        <Text style={styles.detailValue}>{constants.CURRENCY_SYMBOL}0.00</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>STCG</Text>
                        <Text style={styles.detailValue}>{constants.CURRENCY_SYMBOL}0.00</Text>
                    </View>
                </Surface>

                {/* Terms & conditions disclosure */}
                <View style={styles.termsWrap}>
                    <TermsDisclosureCard variant="compact" />
                </View>

                {/* Continue button */}
                <Pressable
                    style={[styles.continueBtn, loading && styles.continueBtnDisabled]}
                    onPress={handleContinue}
                    disabled={loading}
                >
                    <Text style={styles.continueBtnText}>
                        {loading ? 'Processing...' : 'Continue to redeem'}
                    </Text>
                </Pressable>
            </ActionsheetContent>
        </Actionsheet>

        {currentMember?.id && pendingRedemptionOrderId ? (
            <ConsentOtpDrawer
                isOpen={consentDrawerOpen}
                onClose={handleConsentClose}
                transactionType="REDEMPTION"
                investorId={currentMember.id}
                orderId={pendingRedemptionOrderId}
                snapshot={{ amount, isin: order?.isin }}
                onVerified={handleConsentVerified}
                title="Confirm redemption with OTP"
            />
        ) : null}
        </>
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
    },
    amountBlock: {
        width: '100%',
        marginTop: 8,
    },
    amountLabel: {
        fontSize: 14,
        color: '#64748b',
        fontWeight: '500',
    },
    amountRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginTop: 6,
        gap: 8,
    },
    currency: {
        fontSize: 26,
        fontWeight: '800',
        color: '#0f172a',
        lineHeight: 34,
    },
    amountValue: {
        fontSize: 32,
        fontWeight: '800',
        color: '#0f172a',
        lineHeight: 38,
        flexShrink: 1,
    },
    approxPill: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: '#f1f5f9',
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        marginBottom: 4,
    },
    approxPillText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#475569',
    },
    disclaimer: {
        fontSize: 12,
        color: '#94a3b8',
        lineHeight: 18,
        marginTop: 10,
    },
    readMore: {
        color: ACCENT_COLORS.finhite_blue,
        fontWeight: '600',
    },
    detailsCard: {
        width: '100%',
        padding: 16,
        marginTop: 12,
        gap: 12,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    detailLabel: {
        fontSize: 13,
        color: '#64748b',
        flexShrink: 0,
    },
    detailValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#0f172a',
    },
    detailValueBold: {
        fontSize: 13,
        fontWeight: '800',
        color: '#0f172a',
        flexShrink: 1,
        textAlign: 'right',
        marginLeft: 12,
    },
    capitalGainsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    capitalGainsTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0f172a',
    },
    infoIconText: {
        fontSize: 14,
        color: '#94a3b8',
    },
    termsWrap: {
        width: '100%',
        marginTop: 12,
    },
    continueBtn: {
        width: '100%',
        marginTop: 16,
        backgroundColor: ACCENT_COLORS.finhite_blue,
        borderRadius: 999,
        paddingVertical: 16,
        alignItems: 'center',
    },
    continueBtnDisabled: {
        backgroundColor: '#94a3b8',
    },
    continueBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ffffff',
    },
});
