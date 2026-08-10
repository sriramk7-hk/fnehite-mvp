import { useState, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Surface } from '@/components/ui/surface';
import { Divider } from '@/components/ui/divider';
import { NumPad } from '@/components/ui/numpad';
import { AmountDisplay } from '@/components/payments/amount-display';
import { RedeemSummaryDrawer } from '@/components/portfolio/redeem-summary-drawer';
import { ACCENT_COLORS } from '@/constants/theme';
import { useCurrentHoldingStore } from '@/stores/current-holding-store';
import { useRedemptionStore } from '@/stores/redemption-store';
import { useMembersStore } from '@/stores/membersStore';
import { useGuardianOfCurrentMember } from '@/hooks/useGuardianOfCurrentMember';
import { useAmountInput } from '@/hooks/use-amount-input';
import { formatWithCommas } from '@/utils/util';
import constants from '@/constants/constants';

function maskAccount(accountNumber: string) {
    if (!accountNumber || accountNumber.length <= 4) return accountNumber;
    return '····' + accountNumber.slice(-4);
}

function nextBusinessDay(from: Date): Date {
    const d = new Date(from);
    do {
        d.setDate(d.getDate() + 1);
    } while (d.getDay() === 0 || d.getDay() === 6);
    return d;
}

function formatTransferDate(d: Date) {
    const day = d.getDate();
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = String(d.getFullYear()).slice(2);
    return `${day} ${month} '${year}`;
}

export default function RedeemScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [redeemAll, setRedeemAll] = useState(false);
    const [summaryOpen, setSummaryOpen] = useState(false);

    const fundWithMeta = useCurrentHoldingStore((s) => s.holding);
    const setOrder = useRedemptionStore((s) => s.setOrder);
    const currentMember = useMembersStore((s) => s.currentMember);
    const guardian = useGuardianOfCurrentMember();
    const isRecordOnly = !!currentMember?.recordOnly;

    const { amountStr, amount, handleKey, setAmountStr } = useAmountInput('');

    const holding = fundWithMeta?.holding;
    const name = holding?.fund || holding?.isin || 'Unknown Fund';
    const availableValue = holding?.currentValue ?? 0;
    const totalUnits = holding?.totalUnits ?? 0;
    const currentNav = totalUnits > 0 ? availableValue / totalUnits : 0;

    const bankSource = isRecordOnly ? guardian : currentMember;
    const primaryBank = bankSource?.banks?.find((b) => b.isPrimary) ?? bankSource?.banks?.[0];

    const transferDate = formatTransferDate(nextBusinessDay(nextBusinessDay(new Date())));

    useEffect(() => {
        if (redeemAll) {
            setAmountStr(String(availableValue));
        }
    }, [redeemAll, availableValue, setAmountStr]);

    // Auto-uncheck Redeem All if user types a different amount
    useEffect(() => {
        if (redeemAll && amount !== availableValue) {
            setRedeemAll(false);
        }
    }, [amount, availableValue, redeemAll]);

    const isValid = amount > 0 && amount <= availableValue;

    const handleProceed = () => {
        if (!isValid) return;
        setOrder({
            fundName: name,
            isin: holding?.isin,
            amount,
            currentValue: availableValue,
            currentNav: currentNav,
            bankAccountId: primaryBank?.id,
            bankName: primaryBank?.bankName,
            accountNumber: primaryBank?.accountNumber,
        });
        setSummaryOpen(true);
    };

    // Bank initials for avatar
    const bankInitials = primaryBank?.bankName?.slice(0, 2).toUpperCase() || 'BK';

    return (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
            {/* Header */}
            <HStack style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.backBtn}>
                    <ChevronLeft size={24} color="#0f172a" />
                </Pressable>
                <Text style={styles.headerTitle}>Redeem</Text>
                <View style={styles.backBtn} />
            </HStack>

            {/* Scheme + folio + available info */}
            <Surface style={styles.infoCard}>
                <Text style={styles.schemeName} numberOfLines={2}>{name}</Text>
                {holding?.folioNumber ? (
                    <HStack style={styles.folioRow} space="sm">
                        <Text style={styles.folioLabel}>Folio no. {holding.folioNumber}</Text>
                        <View style={styles.dematBadge}>
                            <Text style={styles.dematBadgeText}>Demat</Text>
                        </View>
                    </HStack>
                ) : null}
                <Divider style={styles.infoDivider} />
                <HStack style={styles.availableRow}>
                    <Text style={styles.availableLabel}>Available</Text>
                    <Text style={styles.availableValue}>
                        {totalUnits > 0 ? `${totalUnits.toFixed(2)} units · ` : ''}
                        {constants.CURRENCY_SYMBOL}{formatWithCommas(Math.round(availableValue))}
                    </Text>
                </HStack>
            </Surface>

            {/* Amount display area */}
            <View style={styles.amountArea}>
                <AmountDisplay amount={amountStr} label="" />

                {/* Redeem All checkbox */}
                <Pressable style={styles.redeemAllRow} onPress={() => setRedeemAll((v) => !v)}>
                    <View style={[styles.checkbox, redeemAll && styles.checkboxChecked]}>
                        {redeemAll ? <Text style={styles.checkmark}>✓</Text> : null}
                    </View>
                    <Text style={styles.redeemAllLabel}>Redeem All</Text>
                </Pressable>
            </View>

            {/* Bottom section: bank chip + numpad + proceed */}
            <View style={[styles.bottom, { paddingBottom: insets.bottom + 8 }]}>
                {/* Bank chip */}
                {primaryBank ? (
                    <HStack style={styles.bankChip} space="sm">
                        <View style={styles.bankInitials}>
                            <Text style={styles.bankInitialsText}>{bankInitials}</Text>
                        </View>
                        <VStack space="xs" style={{ flex: 1 }}>
                            <Text style={styles.bankName}>
                                {primaryBank.bankName} {maskAccount(primaryBank.accountNumber)}
                            </Text>
                            <Text style={styles.bankSub}>
                                Expected transfer by {transferDate}
                                {isRecordOnly && guardian ? ` · via ${guardian.name}` : ''}
                            </Text>
                        </VStack>
                    </HStack>
                ) : (
                    <HStack style={styles.bankChip}>
                        <Text style={[styles.bankSub, { color: '#ef4444' }]}>No primary bank account found</Text>
                    </HStack>
                )}

                <NumPad onKey={handleKey} />

                <Pressable
                    style={[styles.proceedBtn, (!isValid || !primaryBank) && styles.proceedBtnDisabled]}
                    onPress={handleProceed}
                    disabled={!isValid || !primaryBank}
                >
                    <Text style={styles.proceedBtnText}>Proceed</Text>
                </Pressable>
            </View>

            <RedeemSummaryDrawer isOpen={summaryOpen} onClose={() => setSummaryOpen(false)} />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    header: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backBtn: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
        textAlign: 'center',
    },
    infoCard: {
        marginHorizontal: 16,
        padding: 14,
    },
    schemeName: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0f172a',
        lineHeight: 18,
    },
    folioRow: {
        marginTop: 8,
        alignItems: 'center',
    },
    folioLabel: {
        fontSize: 12,
        color: '#475569',
        fontWeight: '500',
    },
    dematBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        backgroundColor: '#f1f5f9',
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    dematBadgeText: {
        fontSize: 10,
        color: '#475569',
        fontWeight: '700',
    },
    infoDivider: {
        marginVertical: 12,
    },
    availableRow: {
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    availableLabel: {
        fontSize: 12,
        color: '#64748b',
        fontWeight: '600',
    },
    availableValue: {
        fontSize: 13,
        fontWeight: '800',
        color: '#0f172a',
    },
    amountArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
    },
    redeemAllRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 8,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 5,
        borderWidth: 1.5,
        borderColor: '#cbd5e1',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
    },
    checkboxChecked: {
        backgroundColor: ACCENT_COLORS.finhite_blue,
        borderColor: ACCENT_COLORS.finhite_blue,
    },
    checkmark: {
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '700',
    },
    redeemAllLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#475569',
    },
    bottom: {
        paddingHorizontal: 16,
        paddingTop: 12,
        gap: 8,
    },
    bankChip: {
        backgroundColor: '#f8fafc',
        borderRadius: 14,
        padding: 14,
        alignItems: 'center',
        marginBottom: 4,
    },
    bankInitials: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: ACCENT_COLORS.finhite_blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bankInitialsText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 13,
    },
    bankName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0f172a',
    },
    bankSub: {
        fontSize: 11,
        color: '#64748b',
    },
    proceedBtn: {
        marginTop: 6,
        backgroundColor: ACCENT_COLORS.finhite_blue,
        borderRadius: 999,
        paddingVertical: 16,
        alignItems: 'center',
    },
    proceedBtnDisabled: {
        backgroundColor: '#cbd5e1',
    },
    proceedBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ffffff',
    },
});
