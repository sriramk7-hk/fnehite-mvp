import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import constants from '@/constants/constants';
import { Input, InputField } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { ACCENT_COLORS, THEME_COLORS } from '@/constants/theme';
import { formatDateWithTime } from '@/utils/util';
import { LineChart } from 'react-native-chart-kit';
import { IndividualFundHeader } from '../portfolio/individual-fund-header';

type Props = {
  order: any;
  onClose: () => void;
  onSell?: (order: any, amount: number) => void;
};

const screenWidth = Dimensions.get('window').width;
const drawerHeight = Dimensions.get('window').height - 40;

/**
 * Generates a smooth holding performance curve between invested and current value.
 */
function generatePerformanceCurve(invested: number, current: number): number[] {
  if (!invested || invested <= 0) return [];
  const diff = current - invested;
  const factors = [0, 0.25, 0.5, 0.75, 1.0];
  return factors.map(f => {
    const base = invested + diff * f;
    const wave = invested * 0.008 * Math.sin(f * Math.PI * 2);
    return Math.round(base + wave);
  });
}

function getChartLabels(dateStr?: string): string[] {
  if (!dateStr) return ['Start', '', '', '', 'Now'];
  const start = new Date(dateStr);
  const label = start.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  return [label, '', '', '', 'Now'];
}

const SellFundDrawer: React.FC<Props> = ({ order, onClose, onSell }) => {
  const [amount, setAmount] = useState<string>('');
  const [chartWidth, setChartWidth] = useState<number>(screenWidth - 60);

  const handleSell = () => {
    const value = parseFloat(amount as any) || 0;
    if (value <= 0) return;
    onSell?.(order, value);
  };

  // Performance data
  const invested = order?.investedAmount || 0;
  const current = order?.currentValue || invested;
  const gain = current - invested;
  const gainPct = order?.gainPercent ?? (invested > 0 ? ((gain / invested) * 100) : 0);
  const isPositive = gain >= 0;

  const perfData = generatePerformanceCurve(invested, current);
  const hasChart = perfData.length > 0 && invested > 0;
  const labels = getChartLabels(order?.date);

  return (
    <View style={[styles.container, { height: drawerHeight }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <VStack space="lg">

          {/* Header */}
          <VStack space="xs">
            <IndividualFundHeader fund={{ name: order?.fundName || 'Order Details', amcLogo: order?.logo }} />
            {order?.isLinkedToGoal && (
              <View style={styles.goalBadge}>
                <Text style={styles.goalBadgeText}>🎯 {order.goalName}</Text>
              </View>
            )}
            {order?.date && (
              <Text style={styles.dateLine}>Purchased {formatDateWithTime(order.date)}</Text>
            )}
          </VStack>

          <Divider />

          <VStack space="sm" style={styles.sellCard}>
            <Text style={styles.cardLabel}>Redeem</Text>
            <Text style={styles.sellHint}>
              Available: {constants.CURRENCY_SYMBOL}{current.toLocaleString()}
            </Text>
            <Input style={styles.input}>
              <InputField
                keyboardType="numeric"
                placeholder={`Enter amount (${constants.CURRENCY_SYMBOL})`}
                value={amount}
                onChangeText={(v) => setAmount(v.replace(/[₹,\s]/g, ''))}
                style={styles.inputField}
              />
            </Input>
            <Button
              onPress={handleSell}
              disabled={!amount || parseFloat(amount) <= 0}
              style={[styles.sellButton, (!amount || parseFloat(amount) <= 0) && styles.sellButtonDisabled]}
            >
              <ButtonText style={styles.sellButtonText}>Sell</ButtonText>
            </Button>
          </VStack>


          {/* Performance Chart */}
          {hasChart && (
            <VStack space="sm" style={styles.chartCard}>
              <HStack style={styles.chartHeader}>
                <Text style={styles.cardLabel}>Performance</Text>
                <View style={[styles.gainPill, { backgroundColor: isPositive ? '#dcfce7' : '#fef2f2' }]}>
                  <Text style={[styles.gainPillText, { color: isPositive ? '#16a34a' : ACCENT_COLORS.finhite_red }]}>
                    {isPositive ? '▲' : '▼'} {Math.abs(gainPct).toFixed(2)}%
                  </Text>
                </View>
              </HStack>

              <LineChart
                data={{
                  labels: labels,
                  datasets: [{
                    data: perfData,
                    color: () => isPositive ? '#16a34a' : ACCENT_COLORS.finhite_red,
                    strokeWidth: 2.5,
                  }],
                }}
                width={chartWidth}
                height={180}
                withDots={false}
                withInnerLines={false}
                withOuterLines={false}
                withVerticalLines={false}
                withHorizontalLines={false}
                withVerticalLabels={true}
                withHorizontalLabels={false}
                chartConfig={{
                  backgroundColor: 'transparent',
                  backgroundGradientFrom: '#ffffff',
                  backgroundGradientTo: '#ffffff',
                  decimalPlaces: 0,
                  color: () => isPositive ? '#16a34a' : ACCENT_COLORS.finhite_red,
                  labelColor: () => '#9ca3af',
                  propsForBackgroundLines: { strokeWidth: 0 },
                  propsForLabels: { fontSize: 10, fontWeight: '500' },
                  fillShadowGradientFrom: isPositive ? '#16a34a' : ACCENT_COLORS.finhite_red,
                  fillShadowGradientTo: '#ffffff',
                  fillShadowGradientFromOpacity: 0.12,
                  fillShadowGradientToOpacity: 0,
                }}
                segments={4}
                bezier
                style={styles.chart}
              />

              {/* Stats Row */}
              <HStack style={styles.statsRow}>
                <VStack style={styles.statItem}>
                  <Text style={styles.statLabel}>Invested</Text>
                  <Text style={styles.statValue}>{constants.CURRENCY_SYMBOL}{invested.toLocaleString()}</Text>
                </VStack>
                <View style={styles.statDivider} />
                <VStack style={styles.statItem}>
                  <Text style={styles.statLabel}>Current</Text>
                  <Text style={[styles.statValue, { color: isPositive ? '#16a34a' : ACCENT_COLORS.finhite_red }]}>
                    {constants.CURRENCY_SYMBOL}{current.toLocaleString()}
                  </Text>
                </VStack>
                <View style={styles.statDivider} />
                <VStack style={styles.statItem}>
                  <Text style={styles.statLabel}>Returns</Text>
                  <Text style={[styles.statValue, { color: isPositive ? '#16a34a' : ACCENT_COLORS.finhite_red }]}>
                    {isPositive ? '+' : ''}{constants.CURRENCY_SYMBOL}{gain.toLocaleString()}
                  </Text>
                </VStack>
              </HStack>
            </VStack>
          )}
        </VStack>
      </ScrollView>
    </View>
  );
};

export { SellFundDrawer };

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    paddingBottom: 20,
    width: '100%',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  goalBadge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    marginTop: 2,
  },
  goalBadgeText: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '600',
  },
  dateLine: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
    marginTop: 2,
  },

  // Chart card
  chartCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  chartHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  gainPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  gainPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  chart: {
    borderRadius: 10,
    alignSelf: 'center',
  },

  // Stats
  statsRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#9ca3af',
    fontWeight: '500',
  },
  statValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#e5e7eb',
  },

  // Sell card
  sellCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  sellHint: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    height: 48,
  },
  inputField: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  sellButton: {
    backgroundColor: ACCENT_COLORS.finhite_red,
    borderRadius: 14,
    height: 52,
    marginTop: 4,
  },
  sellButtonDisabled: {
    opacity: 0.5,
  },
  sellButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
