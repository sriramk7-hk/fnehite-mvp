import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, ArrowUpRight, List } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { Divider } from '@/components/ui/divider';
import { Image as UIImage } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import {
    Actionsheet,
    ActionsheetBackdrop,
    ActionsheetContent,
    ActionsheetDragIndicator,
    ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { useCurrentHoldingStore } from '@/stores/current-holding-store';
import { useFundStore } from '@/stores';
import { formatWithCommas } from '@/utils/util';
import constants from '@/constants/constants';
import { INVESTMENT_OPTIONS } from '@/constants/menu';
import { ACCENT_COLORS } from '@/constants/theme';
import type { FundWithMeta } from '@/utils/portfolio-allocation';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    fund: FundWithMeta | null;
};

export function HoldingActionDrawer({ isOpen, onClose, fund }: Props) {
    const router = useRouter();
    const setHolding = useCurrentHoldingStore((s) => s.setHolding);

    if (!fund) return null;

    const { holding } = fund;
    const name = holding.fund || holding.isin || 'Unknown Fund';
    const currentValue = holding.currentValue ?? holding.invested ?? 0;

    const handleRedeem = () => {
        setHolding(fund);
        onClose();
        router.push('/(portfolio)/redeem');
    };

    const handleInvestmentDetails = () => {
        setHolding(fund);
        onClose();
        router.push('/(portfolio)/holding-details');
    };

    const seedFundStoreFromHolding = () => {
        useFundStore.getState().setCurrentFund({
            name: holding.fund || holding.isin,
            amcLogo: holding.amcLogo,
            isin: holding.isin,
            category: holding.category,
            subCategory: holding.subCategory,
        });
    };

    const handleOneTime = () => {
        seedFundStoreFromHolding();
        onClose();
        router.push({
            pathname: '/(investment)/investment-details',
            params: { investmentType: INVESTMENT_OPTIONS.LUMPSUM },
        });
    };

    const handleStartSIP = () => {
        seedFundStoreFromHolding();
        onClose();
        router.push({
            pathname: '/(investment)/investment-details',
            params: { investmentType: INVESTMENT_OPTIONS.SIP },
        });
    };

    return (
        <Actionsheet isOpen={isOpen} onClose={onClose}>
            <ActionsheetBackdrop />
            <ActionsheetContent style={styles.sheet}>
                <ActionsheetDragIndicatorWrapper>
                    <ActionsheetDragIndicator />
                </ActionsheetDragIndicatorWrapper>

                {/* Fund header row — taps to investment details */}
                <Pressable onPress={handleInvestmentDetails} style={styles.fundRow}>
                    {holding.amcLogo ? (
                        <UIImage source={holding.amcLogo} style={styles.logo} resizeMode="contain" />
                    ) : (
                        <InitialAvatar name={name} size={40} />
                    )}
                    <View style={styles.fundNameCol}>
                        <Text style={styles.fundName} numberOfLines={2}>{name}</Text>
                    </View>
                    <Text style={styles.fundValue}>
                        {constants.CURRENCY_SYMBOL}{formatWithCommas(Math.round(currentValue))}
                    </Text>
                    <ChevronRight size={18} color="#94a3b8" />
                </Pressable>

                <Divider />

                {/* Redeem row */}
                <Pressable onPress={handleRedeem} style={styles.actionRow}>
                    <View style={[styles.iconCircle, { backgroundColor: ACCENT_COLORS.finhite_blue_light }]}>
                        <ArrowUpRight size={20} color={ACCENT_COLORS.finhite_blue} />
                    </View>
                    <Text style={styles.actionLabel}>Redeem</Text>
                    <ChevronRight size={18} color="#94a3b8" />
                </Pressable>

                <Divider />

                {/* Investment details row */}
                <Pressable onPress={handleInvestmentDetails} style={styles.actionRow}>
                    <View style={[styles.iconCircle, { backgroundColor: '#f1f5f9' }]}>
                        <List size={20} color="#475569" />
                    </View>
                    <Text style={styles.actionLabel}>Investment details</Text>
                    <ChevronRight size={18} color="#94a3b8" />
                </Pressable>

                {/* Bottom CTA buttons */}
                <View style={styles.btnRow}>
                    <Pressable style={styles.btnOutline} onPress={handleOneTime}>
                        <Text style={styles.btnOutlineText}>One Time</Text>
                    </Pressable>
                    <Pressable style={styles.btnFilled} onPress={handleStartSIP}>
                        <Text style={styles.btnFilledText}>Start SIP</Text>
                    </Pressable>
                </View>
            </ActionsheetContent>
        </Actionsheet>
    );
}

const styles = StyleSheet.create({
    sheet: {
        paddingBottom: 24,
        paddingHorizontal: 16,
        paddingTop: 8,
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    fundRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 14,
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: '#f8fafc',
    },
    fundNameCol: {
        flex: 1,
    },
    fundName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0f172a',
        lineHeight: 18,
    },
    fundValue: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0f172a',
    },
    actionRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingVertical: 16,
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionLabel: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: '#0f172a',
    },
    btnRow: {
        width: '100%',
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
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
