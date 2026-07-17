import React, { useMemo } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { ChevronRight } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ACCENT_COLORS } from '@/constants/theme';
import { PREMADE_PIE_COLORS } from '@/constants/premade';
import type { PremadeBundle } from '@/types/premade';

type Props = {
    bundle: PremadeBundle;
    onPress: () => void;
};

type LegendEntry = {
    label: string;
    percentage: number;
    color: string;
};

const CHART_SIZE = 96;
const PIE_ACCESSOR = 'population';
const SCREEN_WIDTH = Dimensions.get('window').width;

export function PremadePortfolioSelectCard({ bundle, onPress }: Props) {
    const legend: LegendEntry[] = useMemo(
        () =>
            (bundle.bundle || []).map((cat, i) => ({
                label: cat.subCategory,
                percentage: cat.percentage,
                color: PREMADE_PIE_COLORS[i % PREMADE_PIE_COLORS.length],
            })),
        [bundle.bundle]
    );

    const chartData = useMemo(
        () =>
            legend.map((entry) => ({
                name: entry.label,
                population: entry.percentage,
                color: entry.color,
                legendFontColor: '#4b5563',
                legendFontSize: 11,
            })),
        [legend]
    );

    const fundCount = useMemo(
        () => (bundle.bundle || []).reduce((sum, c) => sum + (c.items?.length || 0), 0),
        [bundle.bundle]
    );

    return (
        <Pressable onPress={onPress} style={styles.card}>
            <HStack space="md" style={styles.row}>
                <View style={styles.chartWrap}>
                    <PieChart
                        data={chartData}
                        width={CHART_SIZE}
                        height={CHART_SIZE}
                        chartConfig={{ color: () => '#333' }}
                        accessor={PIE_ACCESSOR}
                        backgroundColor="transparent"
                        paddingLeft={`${CHART_SIZE / 4}`}
                        hasLegend={false}
                        absolute
                    />
                </View>

                <VStack space="xs" style={styles.content}>
                    <Text style={styles.title} numberOfLines={1}>
                        {bundle.name}
                    </Text>
                    <Text style={styles.subtitle} numberOfLines={1}>
                        {bundle.description || 'Curated Multi-Asset Portfolio'}
                        {fundCount > 0 ? ` · ${fundCount} funds` : ''}
                    </Text>

                    <View style={styles.legendGrid}>
                        {legend.map((entry, i) => (
                            <View key={i} style={styles.legendItem}>
                                <View style={[styles.dot, { backgroundColor: entry.color }]} />
                                <Text style={styles.legendText} numberOfLines={1}>
                                    {entry.label} {entry.percentage}%
                                </Text>
                            </View>
                        ))}
                    </View>
                </VStack>

                <View style={styles.chevron}>
                    <ChevronRight size={16} color="#ffffff" />
                </View>
            </HStack>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    row: {
        alignItems: 'center',
    },
    chartWrap: {
        width: CHART_SIZE,
        height: CHART_SIZE,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        fontSize: 12,
        color: '#64748b',
        marginBottom: 4,
    },
    legendGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 2,
        rowGap: 4,
        columnGap: 8,
        width: SCREEN_WIDTH * 0.5,
    } as any,
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '46%',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    legendText: {
        fontSize: 11,
        color: '#374151',
        flexShrink: 1,
    },
    chevron: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: ACCENT_COLORS.finhite_blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
