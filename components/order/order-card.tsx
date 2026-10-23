import { paymentAcknowledged, scheduledProcessingText } from "@/utils/purchase-allocation";

import { StyleSheet, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetDragIndicator } from '@/components/ui/actionsheet'
import { SellFundDrawer } from '@/components/order/sell-fund-drawer'
import { useMutation } from '@tanstack/react-query';
import { completeMFOrder, createMFRedemption } from '@/api/purchase';
import { useMessage } from '@/context/MessageContext';
import { useRedemptionStore } from '@/stores/redemption-store';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';
import { OrderCardDetails } from '@/components/order/order-details-drawer';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { Divider } from '@/components/ui/divider';
import constants from '@/constants/constants';
import { Text } from '../ui/text';
import { ACCENT_COLORS } from '@/constants/theme';
import { IndividualFundHeader } from '@/components/portfolio/individual-fund-header';
import { HStack } from '@/components/ui/hstack';

export type Order = {
  id: string;
  fundName: string;
  isin: string;
  investedAmount: number;
  currentValue: number;
  logo: string;
  date: string; // ISO date
  gainPercent?: number;
  isLinkedToGoal?: boolean;
  goalName?: string;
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
          <VStack space="xs">
            <IndividualFundHeader titleSize={12} fund={{ name: order.fundName, amcLogo: order.logo }} />
          </VStack>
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

          </View>
          <HStack space={"md"}>
            <View style={styles.pill}>
              <Text style={{
                color: gainPct > 0 ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red
              }}>{gainPct.toFixed(2)}%</Text>
            </View>
            {order.isLinkedToGoal && (
              <View style={styles.goalBadge}>
                <ThemedText style={styles.goalBadgeText}>Goal: {order.goalName}</ThemedText>
              </View>
            )}
          </HStack>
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

export type PendingOrder = {
  id: string;
  isBundleOrder: boolean;
  fundName: string;
  fundId: string;
  logo: string;
  amount: number;
  date: string;
  statusText: string;
  isAwaitingUnitsAllocation?: boolean;
  scheduledOn?: string | null;
  isPending: boolean;
  isFailed?: boolean;
  isPaymentCompleted: boolean;
  isPaymentPending?: boolean;
  isPaymentFailed?: boolean;
  investmentType: string;
  isLinkedToGoal?: boolean;
  goalName?: string;
  orders?: any[];
  isSIPPlanOrder?: boolean;
  isConsentUpdated?: boolean;
  orderStatus?: string;
  orderId?: string;
  transactionId?: string;
};

type PendingProps = {
  order: PendingOrder;
  onPress?: (order: PendingOrder) => void;
};

export function PendingOrderCard({ order, onPress }: PendingProps) {
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [loading, setLoading] = useState(false);

  const handlePress = () => {
    setDrawerVisible(true)
    onPress?.(order)
  }

  const handleClose = () => {
    setDrawerVisible(false)
  }

  const { showMessage } = useMessage();
  const router = useRouter();

  const handleFinalizeOrder = async (ord: any) => {
    setLoading(true);
    try {
      const completeResp = await completeMFOrder({ orderId: ord?.orderId });
      if (paymentAcknowledged(completeResp)) {
        router.replace({ pathname: '/(payments)/payment-success', params: { orderId: ord.orderId, investmentType: ord.investmentType } });
      } else {
        throw new Error('Order completion failed');
      }
    } catch (err: any) {
      showMessage({ type: 'error', message: err.message || 'Order completion failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteOrder = (ord: any) => {
    if (ord?.isPaymentCompleted) {
      handleFinalizeOrder(ord);
    } else {
      setDrawerVisible(false);
      router.push({ pathname: "/(payments)/confirm-payment", params: { orderId: ord?.orderId, transactionId: ord?.transactionId, investmentType: ord?.investmentType } })
    }
  }

  const handleCompletePayment = (ord: any) => {
    setDrawerVisible(false);
    router.push({ pathname: "/(payments)/confirm-payment", params: { orderId: ord?.orderId, transactionId: ord?.transactionId, investmentType: ord?.investmentType, isRetry: 'true', amount: ord?.amount } })
  }

  return (
    <>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
        <VStack space="md" style={styles.card}>
          <VStack space="xs">
            <IndividualFundHeader titleSize={12} fund={{ name: order.fundName, amcLogo: order.logo }} />
          </VStack>
          {order.isAwaitingUnitsAllocation && (
            <VStack space="xs">
              <Text>Waiting for units allocation</Text>
              <Text>{scheduledProcessingText(order.scheduledOn)}</Text>
            </VStack>
          )}
          <Divider />
          <View style={styles.row}>

            <View style={[styles.col]}>
              <ThemedText type="small" style={styles.label}>Amount</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.value}>{constants.CURRENCY_SYMBOL}{order.amount.toLocaleString()}</ThemedText>
            </View>

            <View style={[styles.col]}>
              <ThemedText type="small" style={styles.label}>Status</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.value}>{order.statusText}</ThemedText>
            </View>
          </View>
          <HStack space={"md"}>
            {order.isLinkedToGoal && (
              <View style={styles.goalBadge}>
                <ThemedText style={styles.goalBadgeText}>Goal: {order.goalName}</ThemedText>
              </View>
            )}
          </HStack>
        </VStack>
      </TouchableOpacity>

      <Actionsheet isOpen={drawerVisible} onClose={handleClose}>
        <ActionsheetBackdrop />
        <ActionsheetContent>
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          <OrderCardDetails
            loading={loading}
            order={order}
            onCompleteOrder={handleCompleteOrder}
            onCompletePayment={handleCompletePayment}
            onClose={handleClose}
          />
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
    paddingVertical: 2,
    borderRadius: 4,
  },
  goalBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  goalBadgeText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
  },
});
