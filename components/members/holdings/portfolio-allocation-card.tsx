import { StyleSheet, View } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { Surface } from '@/components/ui/surface';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { NoData } from '@/components/ui/no-data';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import constants from '@/constants/constants';
import { ACCENT_COLORS } from '@/constants/theme';
import {
    ALLOCATION_BAR_HEIGHT,
    PORTFOLIO_ALLOCATION_COPY,
} from '@/constants/portfolio-allocation';
import { formatWithCommas } from '@/utils/util';
import type { AllocationGroup } from '@/utils/portfolio-allocation';

type Props = {
    groups: AllocationGroup[];
    totalCurrent: number;
    totalGain: number;
    totalGainPct: number;
    isLoading?: boolean;
};

export function PortfolioAllocationCard({
    groups,
    totalCurrent,
    totalGain,
    totalGainPct,
    isLoading,
}: Props) {
    const gainPositive = totalGain >= 0;
    const gainColor = gainPositive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red;

    return (
        <Surface style={styles.card}>
            <VStack space="md">
                <Text style={styles.title}>{PORTFOLIO_ALLOCATION_COPY.ALLOCATION_TITLE}</Text>

                {isLoading ? (
                    <ListSkeleton />
                ) : groups.length === 0 ? (
                    <NoData message={PORTFOLIO_ALLOCATION_COPY.EMPTY_MESSAGE} />
                ) : (
                    <>
                        <HStack style={styles.totalRow}>
                            <Text style={styles.totalValue}>
                                {constants.CURRENCY_SYMBOL}
                                {formatWithCommas(Math.round(totalCurrent))}
                            </Text>
                            <View style={[styles.gainPill, { backgroundColor: `${gainColor}22` }]}>
                                <Text style={[styles.gainText, { color: gainColor }]}>
                                    {gainPositive ? '+' : '-'}
                                    {constants.CURRENCY_SYMBOL}
                                    {formatWithCommas(Math.round(Math.abs(totalGain)))} (
                                    {gainPositive ? '+' : ''}
                                    {totalGainPct.toFixed(1)}%)
                                </Text>
                            </View>
                        </HStack>

                        <HStack style={styles.bar}>
                            {groups.map((g) => (
                                <View
                                    key={g.key}
                                    style={{
                                        flex: g.percentage,
                                        backgroundColor: g.color,
                                    }}
                                />
                            ))}
                        </HStack>

                        <HStack style={styles.legend}>
                            {groups.map((g) => (
                                <HStack key={g.key} style={styles.legendChip}>
                                    <View style={[styles.dot, { backgroundColor: g.color }]} />
                                    <Text style={styles.legendLabel}>
                                        {g.label} {g.percentage.toFixed(1)}%
                                    </Text>
                                </HStack>
                            ))}
                        </HStack>
                    </>
                )}
            </VStack>
        </Surface>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 16,
    },
    title: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0f172a',
    },
    totalRow: {
        alignItems: 'center',
        gap: 10,
        flexWrap: 'wrap',
    },
    totalValue: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0f172a',
    },
    gainPill: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    gainText: {
        fontSize: 12,
        fontWeight: '700',
    },
    bar: {
        height: ALLOCATION_BAR_HEIGHT,
        borderRadius: 999,
        overflow: 'hidden',
        backgroundColor: '#e2e8f0',
    },
    legend: {
        flexWrap: 'wrap',
        gap: 12,
    },
    legendChip: {
        alignItems: 'center',
        gap: 6,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    legendLabel: {
        fontSize: 12,
        color: '#334155',
        fontWeight: '600',
    },
});
