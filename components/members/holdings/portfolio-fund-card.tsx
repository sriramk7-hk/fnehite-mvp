import { Pressable, StyleSheet, View } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { Surface } from '@/components/ui/surface';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { Image as UIImage } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Divider } from '@/components/ui/divider';
import constants from '@/constants/constants';
import { ACCENT_COLORS } from '@/constants/theme';
import {
    FUND_BAR_HEIGHT,
    PORTFOLIO_ALLOCATION_COPY,
} from '@/constants/portfolio-allocation';
import { formatWithCommas } from '@/utils/util';
import type { FundWithMeta } from '@/utils/portfolio-allocation';

type Props = { fund: FundWithMeta; onPress?: () => void };

export function PortfolioFundCard({ fund, onPress }: Props) {
    const { holding, group, portfolioPct, gain, gainPct } = fund;
    const gainPositive = gain >= 0;
    const gainColor = gainPositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red;

    const invested = holding.invested ?? 0;
    const currentValue = holding.currentValue ?? invested;
    const name = holding.fund || holding.isin || 'Unknown Fund';

    return (
        <Pressable onPress={onPress} disabled={!onPress}>
        <Surface style={styles.card}>
            <VStack space="sm">
                <HStack style={styles.topRow}>
                    {holding.amcLogo ? (
                        <UIImage source={holding.amcLogo} style={styles.logo} resizeMode="contain" />
                    ) : (
                        <InitialAvatar name={name} size={36} />
                    )}
                    <VStack style={styles.middle} space="xs">
                        <Text style={styles.name} numberOfLines={2}>{name}</Text>
                        <Text style={styles.meta} numberOfLines={1}>
                            {group.label} · {PORTFOLIO_ALLOCATION_COPY.PORTFOLIO_SHARE(portfolioPct)}
                        </Text>
                    </VStack>
                    <View style={[styles.gainPill, { backgroundColor: `${gainColor}22` }]}>
                        <Text style={[styles.gainPillText, { color: gainColor }]}>
                            {gainPositive ? '+' : ''}
                            {gainPct.toFixed(1)}%
                        </Text>
                    </View>
                </HStack>

                <View style={[styles.bar, { backgroundColor: group.color }]} />

                <Divider />

                <HStack style={styles.footer}>
                    <VStack style={styles.footerCol} space="xs">
                        <Text style={styles.footerLabel}>{PORTFOLIO_ALLOCATION_COPY.INVESTED_LABEL}</Text>
                        <Text style={styles.footerValue}>
                            {constants.CURRENCY_SYMBOL}
                            {formatWithCommas(Math.round(invested))}
                        </Text>
                    </VStack>
                    <VStack style={styles.footerCol} space="xs">
                        <Text style={styles.footerLabel}>{PORTFOLIO_ALLOCATION_COPY.CURRENT_LABEL}</Text>
                        <Text style={styles.footerValue}>
                            {constants.CURRENCY_SYMBOL}
                            {formatWithCommas(Math.round(currentValue))}
                        </Text>
                    </VStack>
                    <VStack style={[styles.footerCol, styles.footerColRight]} space="xs">
                        <Text style={[styles.footerLabel, styles.footerLabelRight]}>{PORTFOLIO_ALLOCATION_COPY.GAIN_LABEL}</Text>
                        <Text style={[styles.footerValue, { color: gainColor }]}>
                            {gainPositive ? '+' : '-'}
                            {constants.CURRENCY_SYMBOL}
                            {formatWithCommas(Math.round(Math.abs(gain)))}
                        </Text>
                    </VStack>
                </HStack>
            </VStack>
        </Surface>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 14,
    },
    topRow: {
        alignItems: 'center',
        gap: 10,
    },
    logo: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    middle: {
        flex: 1,
    },
    name: {
        fontSize: 13,
        fontWeight: '800',
        color: '#0f172a',
        lineHeight: 17,
    },
    meta: {
        fontSize: 11,
        color: '#64748b',
    },
    gainPill: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 999,
    },
    gainPillText: {
        fontSize: 11,
        fontWeight: '700',
    },
    bar: {
        height: FUND_BAR_HEIGHT,
        borderRadius: 2,
        marginTop: 4,
    },
    footer: {
        alignItems: 'flex-start',
    },
    footerCol: {
        flex: 1,
    },
    footerColRight: {
        alignItems: 'flex-end',
    },
    footerLabel: {
        fontSize: 10,
        color: '#94a3b8',
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    footerLabelRight: {
        textAlign: 'right',
    },
    footerValue: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0f172a',
    },
});
