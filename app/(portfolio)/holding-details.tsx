import { ScrollView, StyleSheet, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, RefreshCw, TrendingUp, BarChart2 } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Surface } from '@/components/ui/surface';
import { Divider } from '@/components/ui/divider';
import { Image as UIImage } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { useCurrentHoldingStore } from '@/stores/current-holding-store';
import { useMembersStore } from '@/stores/membersStore';
import { useFundStore } from '@/stores';
import { getTransactionsByFund } from '@/api/transactions';
import { formatWithCommas } from '@/utils/util';
import constants from '@/constants/constants';
import { ACCENT_COLORS } from '@/constants/theme';
import { INVESTMENT_OPTIONS } from '@/constants/menu';

function maskAccountNumber(accountNumber: string) {
    if (!accountNumber || accountNumber.length <= 4) return accountNumber;
    return '····' + accountNumber.slice(-4);
}

function formatNavDate(dateStr: string | Date | null | undefined) {
    if (!dateStr) return '--';
    const d = new Date(dateStr);
    const day = d.getDate();
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = String(d.getFullYear()).slice(2);
    return `${day} ${month} '${year}`;
}

export default function HoldingDetailsScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const fundWithMeta = useCurrentHoldingStore((s) => s.holding);
    const currentMember = useMembersStore((s) => s.currentMember);

    const holding = fundWithMeta?.holding;
    const isin = holding?.isin || '';
    const memberId = currentMember?.id || '';

    const { data: txData } = useQuery({
        queryKey: ['fund-transactions', memberId, isin],
        queryFn: () => getTransactionsByFund(memberId, isin),
        enabled: !!memberId && !!isin,
    });

    const transactions: any[] = txData?.transactions || [];

    const primaryBank = currentMember?.banks?.find((b) => b.isPrimary) ?? currentMember?.banks?.[0];

    const name = holding?.fund || holding?.isin || 'Unknown Fund';
    const invested = holding?.invested ?? 0;
    const currentValue = holding?.currentValue ?? invested;
    const totalGain = currentValue - invested;
    const totalGainPct = invested > 0 ? (totalGain / invested) * 100 : 0;
    const totalUnits = holding?.totalUnits ?? 0;
    const averageNav = holding?.averageNav ?? 0;
    const currentNav = totalUnits > 0 ? currentValue / totalUnits : 0;
    const gainPositive = totalGain >= 0;
    const gainColor = gainPositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red;

    // Infer invested duration from oldest transaction
    let investedYears = '';
    if (transactions.length > 0) {
        const dates = transactions.map((t) => new Date(t.date).getTime()).filter(Boolean);
        if (dates.length > 0) {
            const oldest = Math.min(...dates);
            const diffMs = Date.now() - oldest;
            const years = diffMs / (1000 * 60 * 60 * 24 * 365.25);
            investedYears = years >= 1 ? `${years.toFixed(1)} years` : `${Math.round(years * 12)} months`;
        }
    }

    const handleRedeem = () => {
        router.push('/(portfolio)/redeem');
    };

    const seedFundStore = () => {
        if (!holding) return;
        useFundStore.getState().setCurrentFund({
            name: holding.fund || holding.isin,
            amcLogo: holding.amcLogo,
            isin: holding.isin,
            category: holding.category,
            subCategory: holding.subCategory,
        });
    };

    const handleOneTime = () => {
        seedFundStore();
        router.push({ pathname: '/(investment)/investment-details', params: { investmentType: INVESTMENT_OPTIONS.LUMPSUM } });
    };

    const handleStartSIP = () => {
        seedFundStore();
        router.push({ pathname: '/(investment)/investment-details', params: { investmentType: INVESTMENT_OPTIONS.SIP } });
    };

    return (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
            {/* Header */}
            <HStack style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.backBtn}>
                    <ChevronLeft size={24} color="#0f172a" />
                </Pressable>
                <Text style={styles.headerTitle}>Investment details</Text>
                <View style={styles.backBtn} />
            </HStack>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

                {/* Fund card */}
                <Surface style={styles.fundCard}>
                    <HStack style={styles.fundCardRow}>
                        {holding?.amcLogo ? (
                            <UIImage source={holding.amcLogo} style={styles.logo} resizeMode="contain" />
                        ) : (
                            <InitialAvatar name={name} size={44} />
                        )}
                        <VStack style={styles.fundCardText} space="xs">
                            <Text style={styles.fundName} numberOfLines={2}>{name}</Text>
                            {investedYears ? (
                                <Text style={styles.fundMeta}>Invested for {investedYears}</Text>
                            ) : null}
                        </VStack>
                        <ChevronLeft size={18} color="#94a3b8" style={{ transform: [{ rotate: '180deg' }] }} />
                    </HStack>
                    {holding?.folioNumber ? (
                        <HStack style={styles.folioRow} space="sm">
                            <Text style={styles.folioLabel}>Folio no. {holding.folioNumber}</Text>
                            <View style={styles.dematBadge}>
                                <Text style={styles.dematBadgeText}>Demat</Text>
                            </View>
                        </HStack>
                    ) : null}
                </Surface>

                {/* Current value & returns */}
                <Surface style={styles.metricsCard}>
                    <Text style={styles.sectionMeta}>CURRENT</Text>
                    <Text style={styles.currentValue}>
                        {constants.CURRENCY_SYMBOL}{formatWithCommas(Math.round(currentValue))}
                    </Text>

                    <VStack space="sm" style={styles.metricsGrid}>
                        <HStack style={styles.metricRow}>
                            <Text style={styles.metricLabel}>Total returns</Text>
                            <Text style={[styles.metricValue, { color: gainColor }]}>
                                {gainPositive ? '+' : ''}{constants.CURRENCY_SYMBOL}{formatWithCommas(Math.round(Math.abs(totalGain)))} ({gainPositive ? '+' : ''}{totalGainPct.toFixed(2)}%)
                            </Text>
                        </HStack>
                        <HStack style={styles.metricRow}>
                            <Text style={styles.metricLabel}>Invested</Text>
                            <Text style={styles.metricValue}>
                                {constants.CURRENCY_SYMBOL}{formatWithCommas(Math.round(invested))}
                            </Text>
                        </HStack>
                        {holding?.xirr != null ? (
                            <HStack style={styles.metricRow}>
                                <Text style={styles.metricLabel}>XIRR</Text>
                                <Text style={styles.metricValue}>{holding.xirr.toFixed(1)}%</Text>
                            </HStack>
                        ) : null}
                    </VStack>
                </Surface>

                {/* NAV & bank details */}
                <Surface style={styles.metricsCard}>
                    <VStack space="sm">
                        {currentNav > 0 ? (
                            <HStack style={styles.metricRow}>
                                <Text style={styles.metricLabel}>Current NAV</Text>
                                <Text style={styles.metricValue}>{constants.CURRENCY_SYMBOL}{currentNav.toFixed(4)}</Text>
                            </HStack>
                        ) : null}
                        {averageNav > 0 ? (
                            <HStack style={styles.metricRow}>
                                <Text style={styles.metricLabel}>Avg NAV</Text>
                                <Text style={styles.metricValue}>{constants.CURRENCY_SYMBOL}{averageNav.toFixed(4)}</Text>
                            </HStack>
                        ) : null}
                        {totalUnits > 0 ? (
                            <HStack style={styles.metricRow}>
                                <Text style={styles.metricLabel}>Redeemable units</Text>
                                <Text style={styles.metricValue}>{totalUnits.toFixed(2)}</Text>
                            </HStack>
                        ) : null}
                        {primaryBank ? (
                            <HStack style={styles.metricRow}>
                                <Text style={styles.metricLabel}>Redeem to</Text>
                                <Text style={[styles.metricValue, { color: ACCENT_COLORS.finhite_blue }]}>
                                    {primaryBank.bankName} {maskAccountNumber(primaryBank.accountNumber)}
                                </Text>
                            </HStack>
                        ) : null}
                        <HStack style={styles.metricRow}>
                            <Text style={styles.metricLabel}>Nominee</Text>
                            <Text style={styles.metricValue}>--</Text>
                        </HStack>
                    </VStack>
                </Surface>

                {/* Action buttons: Switch, STP, Redeem */}
                <Surface style={styles.actionsCard}>
                    <HStack style={styles.actionsRow}>
                        <VStack style={styles.actionItem} space="xs">
                            <View style={[styles.actionIcon, { backgroundColor: '#f1f5f9' }]}>
                                <RefreshCw size={18} color="#94a3b8" />
                            </View>
                            <Text style={[styles.actionItemLabel, { color: '#94a3b8' }]}>Switch</Text>
                        </VStack>
                        <VStack style={styles.actionItem} space="xs">
                            <View style={[styles.actionIcon, { backgroundColor: '#f1f5f9' }]}>
                                <TrendingUp size={18} color="#94a3b8" />
                            </View>
                            <Text style={[styles.actionItemLabel, { color: '#94a3b8' }]}>STP</Text>
                        </VStack>
                        <Pressable style={styles.actionItem} onPress={handleRedeem}>
                            <View style={[styles.actionIcon, { backgroundColor: ACCENT_COLORS.finhite_blue_light }]}>
                                <BarChart2 size={18} color={ACCENT_COLORS.finhite_blue} />
                            </View>
                            <Text style={[styles.actionItemLabel, { color: ACCENT_COLORS.finhite_blue }]}>Redeem</Text>
                        </Pressable>
                    </HStack>
                </Surface>

                {/* Transaction history */}
                {transactions.length > 0 ? (
                    <VStack space="sm">
                        <HStack style={styles.txHeader} space="xs">
                            <Text style={styles.txHeaderTitle}>Transaction history</Text>
                        </HStack>
                        {transactions.map((tx: any, idx: number) => (
                            <Surface key={idx} style={styles.txCard}>
                                <HStack style={styles.txRow}>
                                    <VStack space="xs" style={{ flex: 1 }}>
                                        <Text style={styles.txType}>{tx.isBuy ? 'Invested' : 'Redeemed'}</Text>
                                        <Text style={styles.txMeta}>{formatNavDate(tx.date)}</Text>
                                        {tx.units > 0 && tx.nav > 0 ? (
                                            <Text style={styles.txMeta}>
                                                {tx.units.toFixed(2)} units / {constants.CURRENCY_SYMBOL}{tx.nav.toFixed(4)} NAV
                                            </Text>
                                        ) : null}
                                    </VStack>
                                    <Text style={[styles.txAmount, { color: tx.isBuy ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }]}>
                                        {tx.isBuy ? '+' : '-'}{constants.CURRENCY_SYMBOL}{formatWithCommas(Math.round(tx.amount))}
                                    </Text>
                                </HStack>
                            </Surface>
                        ))}
                    </VStack>
                ) : null}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom CTA */}
            <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
                <HStack space="md" style={styles.bottomBtnRow}>
                    <Pressable style={styles.btnOutline} onPress={handleOneTime}>
                        <Text style={styles.btnOutlineText}>One Time</Text>
                    </Pressable>
                    <Pressable style={styles.btnFilled} onPress={handleStartSIP}>
                        <Text style={styles.btnFilledText}>Start SIP</Text>
                    </Pressable>
                </HStack>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f8fafc',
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
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
    },
    scroll: {
        padding: 16,
        gap: 12,
    },
    fundCard: {
        padding: 14,
    },
    fundCardRow: {
        alignItems: 'center',
        gap: 10,
    },
    logo: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: '#f8fafc',
    },
    fundCardText: {
        flex: 1,
    },
    fundName: {
        fontSize: 13,
        fontWeight: '800',
        color: '#0f172a',
        lineHeight: 18,
    },
    fundMeta: {
        fontSize: 11,
        color: '#64748b',
    },
    folioRow: {
        marginTop: 10,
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
    metricsCard: {
        padding: 16,
    },
    sectionMeta: {
        fontSize: 10,
        fontWeight: '700',
        color: '#94a3b8',
        letterSpacing: 1,
        marginBottom: 4,
    },
    currentValue: {
        fontSize: 28,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 16,
    },
    metricsGrid: {
        gap: 10,
    },
    metricRow: {
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    metricLabel: {
        fontSize: 13,
        color: '#64748b',
    },
    metricValue: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0f172a',
    },
    actionsCard: {
        padding: 16,
    },
    actionsRow: {
        justifyContent: 'space-around',
    },
    actionItem: {
        alignItems: 'center',
        gap: 6,
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionItemLabel: {
        fontSize: 12,
        fontWeight: '600',
    },
    txHeader: {
        alignItems: 'center',
        marginTop: 4,
    },
    txHeaderTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: '#0f172a',
    },
    txCard: {
        padding: 14,
    },
    txRow: {
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    txType: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0f172a',
    },
    txMeta: {
        fontSize: 11,
        color: '#64748b',
        marginTop: 2,
    },
    txAmount: {
        fontSize: 15,
        fontWeight: '800',
    },
    bottomBar: {
        paddingHorizontal: 16,
        paddingTop: 12,
        backgroundColor: '#ffffff',
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
    },
    bottomBtnRow: {
        gap: 12,
    },
    btnOutline: {
        flex: 1,
        height: 52,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: ACCENT_COLORS.finhite_blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnOutlineText: {
        fontSize: 16,
        fontWeight: '700',
        color: ACCENT_COLORS.finhite_blue,
    },
    btnFilled: {
        flex: 1,
        height: 52,
        borderRadius: 12,
        backgroundColor: ACCENT_COLORS.finhite_blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnFilledText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ffffff',
    },
});
