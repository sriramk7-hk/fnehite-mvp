
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetDragIndicator } from '@/components/ui/actionsheet'
import { SellFundDrawer } from '@/components/order/sell-fund-drawer'
import { useMutation } from '@tanstack/react-query';
import { createMFRedemption } from '@/api/purchase';
import { useMessage } from '@/context/MessageContext';
import { useRedemptionStore } from '@/stores/redemption-store';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { Divider } from '@/components/ui/divider';
import constants from '@/constants/constants';

export type Order = {
  id: string;
  fundName: string;
  isin: string;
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
  const [drawerVisible, setDrawerVisible] = useState(false)

  const gain = order.currentValue - order.investedAmount;
  const gainPct = order.gainPercent ?? (order.investedAmount ? (gain / order.investedAmount) * 100 : 0);

  const handlePress = () => {
    setDrawerVisible(true)
    onPress?.(order)
  }

  const handleClose = () => {
    setDrawerVisible(false)
  }

  const handleSell = (ord: any, amount: number) => {
    // perform mutation here
    const payload = {
      investorId: useMembersStore.getState().currentMember?.id,
      isin: ord?.isin,
      amount,
    };

    mutation.mutate(payload);
  }

  const { showMessage } = useMessage();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: (payload: any) => createMFRedemption(payload),
    onError: (err: any) => {
      // close drawer and show error
      setDrawerVisible(false);
      showMessage({ type: 'error', message: (err as any)?.message || 'Sell failed' });
    },
    onSuccess: (data: any, variables: any) => {
      // save created redemption to store and close drawer
      useRedemptionStore.getState().setOrder({ id: data?.id || undefined, fundName: order?.fundName, isin: order?.isin, amount: variables.amount, orderId: data?.orderId || undefined });
      setDrawerVisible(false);
      showMessage({ type: 'success', message: 'Redemption created' });
      // optionally navigate to confirmation page
      router.push('/(orders)/sell-lumpsum-order');
    }
  });

  return (
    <>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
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

      <Actionsheet isOpen={drawerVisible} onClose={handleClose}>
        <ActionsheetBackdrop />
        <ActionsheetContent>
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          <SellFundDrawer order={order} onClose={handleClose} onSell={handleSell} />
        </ActionsheetContent>
      </Actionsheet>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: '#fff',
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
