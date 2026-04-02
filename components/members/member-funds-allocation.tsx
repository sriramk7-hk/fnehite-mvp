import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { VStack } from '../ui/vstack';
import { HStack } from '../ui/hstack';
import { PieChart } from 'react-native-chart-kit';
import { ACCENT_COLORS } from '@/constants/theme';
import constants from "@/constants/constants"
import { formatWithCommas } from '@/utils/util';

const ALLOCATION_GRAPH_COLORS = ["#003B5C", "#006766", "#8B4513", "#B22222", "#004D40", "#AD1457"];

export default function MemberFundAllocation({ allocations = [], isLoading = false }: { allocations?: any, isLoading?: boolean }) {
  const ScreenWidth = Dimensions.get("window").width;
  const pieWidth = Math.round(ScreenWidth - 32);
  const chartHeight = 220;

  // Vibrant colors for the chart
  function getColorsBasedIndex(index: number) {
    return ALLOCATION_GRAPH_COLORS[index] || ACCENT_COLORS.finhite_blue;
  }

  // Calculate Total Assets and Total Change %
  const totalAssetsValue = allocations.reduce((acc: number, item: any) => acc + (item.invested || 0), 0);

  // Aggregate change percentage (weighted average or simple aggregate from data)
  // For now, calculating a simple change based on the provided individual percentages
  const avgChangePercent = allocations.length > 0
    ? (allocations.reduce((acc: number, item: any) => acc + (item.percentageChange || 0), 0) / allocations.length).toFixed(1)
    : "0.0";

  // Prepare data for PieChart
  const pieData = allocations.map((item: any, ind: number) => ({
    name: item.isin,
    population: item.allocationPercentage || 1, // Ensure non-zero for rendering
    color: getColorsBasedIndex(ind),
    legendFontColor: '#222',
    legendFontSize: 12,
  }));

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading Allocation...</Text>
      </View>
    )
  }

  return (
    <VStack space="lg" style={styles.container}>

      {/* Chart Section */}
      <Surface style={styles.chartCard}>
        <VStack space="lg">
          <VStack space="xs">
            <Text style={styles.headerTitle}>Portfolio Allocation</Text>
            <Text style={styles.headerSubtitle}>
              A strategic overview of your Retirement Goal assets across diversified equity and debt instruments.
            </Text>
          </VStack>
          <View style={styles.chartWrapper}>
            <PieChart
              data={pieData}
              width={pieWidth}
              height={chartHeight}
              chartConfig={{
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="0"
              center={[pieWidth / 4, 0]} // Center horizontally
              hasLegend={false}
              absolute={false}
            />
          </View>
          <VStack space="md">
            {allocations.map((item: any, idx: number) => {
              const accentColor = getColorsBasedIndex(idx);
              return (
                <Surface key={idx} style={styles.fundCard}>
                  <HStack space="md" className="items-center">
                    {/* Accent Marker */}
                    <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

                    {/* Fund Content */}
                    <VStack style={{ flex: 1 }} space="xs">
                      <Text style={styles.fundName}>{item.fund}</Text>
                      <Text style={styles.fundCategory}>
                        {item.category && item.subCategory ? `${item.category} · ${item.subCategory}` : "MUTUAL FUND"}
                      </Text>
                    </VStack>

                    {/* Fund Values */}
                    <VStack className="items-end" space="xs">
                      <Text style={styles.fundValue}>
                        {constants.CURRENCY_SYMBOL}{formatWithCommas(item.invested)}
                      </Text>
                      <Text style={[styles.fundAllocation, { color: accentColor }]}>
                        {item.allocationPercentage}% Allocation
                      </Text>
                      <Text style={[styles.fundAllocation, { color: item.percentageChange > 0 ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }]}>
                        {item.percentageChange}%
                      </Text>
                    </VStack>
                  </HStack>
                </Surface>
              );
            })}
          </VStack>
        </VStack>
      </Surface>

    </VStack>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#00263E', // Deep blueish
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  chartCard: {
    padding: 14,
  },
  chartWrapper: {
    position: 'relative',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fundCard: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#F8FAFC', // Very light gray/blue
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  accentBar: {
    width: 4,
    height: '100%',
    borderRadius: 2,
  },
  fundName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },
  fundCategory: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  fundValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  fundAllocation: {
    fontSize: 12,
    fontWeight: '600',
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  }
});