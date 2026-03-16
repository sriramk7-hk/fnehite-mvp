import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { Divider } from '@/components/ui/divider';
import constants from '@/constants/constants';

export type Order = {
  id: string;
  fundName: string;
  investedAmount: number;
  currentValue: number;
  date: string; // ISO date
  gainPercent?: number;
};

type Props = {
  order: Order;
  onPress?: (order: Order) => void;
};

export default function OrderCard({ order, onPress }: Props) {
  const gain = order.currentValue - order.investedAmount;
  const gainPct = order.gainPercent ?? (order.investedAmount ? (gain / order.investedAmount) * 100 : 0);

  return (
    <TouchableOpacity onPress={() => onPress?.(order)} activeOpacity={0.8}>
      <VStack space="md" style={styles.card}>
        <ThemedText type="defaultSemiBold" style={styles.title}>{order.fundName}</ThemedText>
        <Divider />
        <View style={styles.row}>
          <View style={styles.col}>
            <ThemedText type="small" style={styles.label}>TOTAL INVESTED</ThemedText>
            <ThemedText type="defaultSemiBold">{constants.CURRENCY_SYMBOL}{order.investedAmount.toLocaleString()}</ThemedText>
          </View>

          <View style={[styles.col]}>
            <ThemedText type="small" style={styles.label}>CURRENT VALUE</ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.value}>{constants.CURRENCY_SYMBOL}{order.currentValue.toLocaleString()}</ThemedText>
          </View>

          <View style={styles.pill}>
            <ThemedText type="small">{gainPct.toFixed(2)}%</ThemedText>
          </View>
        </View>
      </VStack>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
  },
  title: {
    fontSize: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  col: {
    flex: 1,
  },
  label: {
    color: '#6b7280',
    marginBottom: 2,
  },
  value: {
    color: '#0a7ea4',
    textAlign: 'left',
  },
  pill: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    marginLeft: 8,
  },
});
