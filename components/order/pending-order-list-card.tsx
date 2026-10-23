import { paymentAcknowledged, scheduledProcessingText } from "@/utils/purchase-allocation";
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { IndividualFundHeader } from '@/components/portfolio/individual-fund-header';
import { OrderCardDetails } from '@/components/order/order-details-drawer';
import type { PendingOrder } from '@/components/order/order-card';
import { RetryPaymentConfirmModal } from '@/components/order/retry-payment-confirm-modal';
import { completeMFOrder } from '@/api/purchase';
import { useMessage } from '@/context/MessageContext';
import constants from '@/constants/constants';
import { ACCENT_COLORS } from '@/constants/theme';
import { formatDateWithTime, formatWithCommas } from '@/utils/util';

type Props = {
  order: PendingOrder;
  onPress?: (order: PendingOrder) => void;
};

const useDrawerAndFlows = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { showMessage } = useMessage();

  const openDrawer = () => setDrawerVisible(true);
  const closeDrawer = () => setDrawerVisible(false);

  const goToConfirmPayment = (ord: any, extras: Record<string, any> = {}) => {
    setDrawerVisible(false);
    router.push({
      pathname: '/(payments)/confirm-payment',
      params: {
        orderId: ord?.orderId,
        transactionId: ord?.transactionId,
        investmentType: ord?.investmentType,
        ...extras,
      },
    });
  };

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
      goToConfirmPayment(ord);
    }
  };

  const handleCompletePayment = (ord: any) => {
    goToConfirmPayment(ord, { isRetry: 'true', amount: ord?.amount });
  };

  return {
    drawerVisible,
    loading,
    openDrawer,
    closeDrawer,
    handleCompleteOrder,
    handleCompletePayment,
  };
};

const DrawerHost = ({
  order,
  loading,
  drawerVisible,
  onClose,
  onCompleteOrder,
  onCompletePayment,
}: {
  order: PendingOrder;
  loading: boolean;
  drawerVisible: boolean;
  onClose: () => void;
  onCompleteOrder: (o: any) => void;
  onCompletePayment: (o: any) => void;
}) => (
  <Actionsheet isOpen={drawerVisible} onClose={onClose}>
    <ActionsheetBackdrop />
    <ActionsheetContent>
      <ActionsheetDragIndicatorWrapper>
        <ActionsheetDragIndicator />
      </ActionsheetDragIndicatorWrapper>
      <OrderCardDetails
        loading={loading}
        order={order}
        onCompleteOrder={onCompleteOrder}
        onCompletePayment={onCompletePayment}
        onClose={onClose}
      />
    </ActionsheetContent>
  </Actionsheet>
);

const getFailureReason = (order: PendingOrder): string => {
  if (order.isPaymentFailed) return 'UPI payment failed';
  if (order.isFailed) return 'Order failed';
  if (order.isPaymentPending && !order.isPaymentCompleted) return 'Payment not completed';
  return 'Payment required';
};

export function PendingActionCard({ order, onPress }: Props) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const {
    drawerVisible,
    loading,
    openDrawer,
    closeDrawer,
    handleCompleteOrder,
    handleCompletePayment,
  } = useDrawerAndFlows();

  const handleCardPress = () => {
    openDrawer();
    onPress?.(order);
  };

  const handleRetryPress = (e: any) => {
    e?.stopPropagation?.();
    setConfirmOpen(true);
  };

  return (
    <>
      <TouchableOpacity onPress={handleCardPress} activeOpacity={0.85}>
        <VStack space="md" style={styles.actionCard}>
          <HStack className="items-start justify-between" space="md">
            <View style={{ flex: 1 }}>
              <IndividualFundHeader
                titleSize={13}
                fund={{ name: order.fundName, amcLogo: order.logo }}
              />
            </View>
            <Text style={styles.amountText}>
              {constants.CURRENCY_SYMBOL}
              {formatWithCommas(order.amount)}
            </Text>
          </HStack>

          <Text style={styles.failureLine}>
            {getFailureReason(order)} · {formatDateWithTime(order.date)}
          </Text>

          {!order.isPaymentCompleted && <Button style={styles.retryBtn} onPress={handleRetryPress}>
            {loading ? <ButtonSpinner color="#fff" /> : null}
            <ButtonText style={styles.retryBtnText}>Retry payment</ButtonText>
          </Button>}
        </VStack>
      </TouchableOpacity>

      <RetryPaymentConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        fundName={order.fundName}
        amount={order.amount}
        onConfirm={() => handleCompletePayment(order)}
      />

      <DrawerHost
        order={order}
        loading={loading}
        drawerVisible={drawerVisible}
        onClose={closeDrawer}
        onCompleteOrder={handleCompleteOrder}
        onCompletePayment={handleCompletePayment}
      />
    </>
  );
}

export function PendingConsentCard({ order, onPress }: Props) {
  const {
    drawerVisible,
    loading,
    openDrawer,
    closeDrawer,
    handleCompleteOrder,
    handleCompletePayment,
  } = useDrawerAndFlows();
  const router = useRouter();

  const handleCardPress = () => {
    openDrawer();
    onPress?.(order);
  };

  const handleCompleteOtp = (e: any) => {
    e?.stopPropagation?.();
    router.push({
      pathname: '/(payments)/confirm-payment',
      params: {
        orderId: (order as any).orderId,
        transactionId: (order as any).transactionId,
        investmentType: order.investmentType,
      },
    });
  };

  return (
    <>
      <TouchableOpacity onPress={handleCardPress} activeOpacity={0.85}>
        <VStack space="md" style={styles.consentCard}>
          <HStack className="items-start justify-between" space="md">
            <View style={{ flex: 1 }}>
              <IndividualFundHeader
                titleSize={13}
                fund={{ name: order.fundName, amcLogo: order.logo }}
              />
            </View>
            <Text style={styles.amountText}>
              {constants.CURRENCY_SYMBOL}
              {formatWithCommas(order.amount)}
            </Text>
          </HStack>

          <Text style={styles.consentLine}>
            Awaiting your confirmation · placed {formatDateWithTime(order.date)}
          </Text>

          <Button style={styles.consentBtn} onPress={handleCompleteOtp}>
            <ButtonText style={styles.consentBtnText}>Complete OTP</ButtonText>
          </Button>
        </VStack>
      </TouchableOpacity>

      <DrawerHost
        order={order}
        loading={loading}
        drawerVisible={drawerVisible}
        onClose={closeDrawer}
        onCompleteOrder={handleCompleteOrder}
        onCompletePayment={handleCompletePayment}
      />
    </>
  );
}

export function PendingProcessingCard({ order, onPress }: Props) {
  const {
    drawerVisible,
    loading,
    openDrawer,
    closeDrawer,
    handleCompleteOrder,
    handleCompletePayment,
  } = useDrawerAndFlows();

  const handleCardPress = () => {
    openDrawer();
    onPress?.(order);
  };

  return (
    <>
      <TouchableOpacity onPress={handleCardPress} activeOpacity={0.85}>
        <HStack style={styles.processingCard} className="items-center" space="md">
          <View style={styles.clockIcon}>
            <MaterialCommunityIcons name="clock-outline" size={20} color="#F59E0B" />
          </View>

          <VStack style={{ flex: 1 }} space="xs">
            <Text style={styles.processingTitle} numberOfLines={2}>
              {order.fundName}
            </Text>
            <Text style={styles.processingSubtitle}>{order.isAwaitingUnitsAllocation ? 'Waiting for units allocation' : order.statusText || 'Processing'}</Text>
            {order.isAwaitingUnitsAllocation && (
              <Text style={styles.processingSubtitle}>{order.isBundleOrder && !order.scheduledOn
                ? 'See fund details for scheduled processing dates'
                : scheduledProcessingText(order.scheduledOn)}</Text>
            )}
          </VStack>

          <Text style={styles.processingAmount}>
            {constants.CURRENCY_SYMBOL}
            {formatWithCommas(order.amount)}
          </Text>
        </HStack>
      </TouchableOpacity>

      <DrawerHost
        order={order}
        loading={loading}
        drawerVisible={drawerVisible}
        onClose={closeDrawer}
        onCompleteOrder={handleCompleteOrder}
        onCompletePayment={handleCompletePayment}
      />
    </>
  );
}

const styles = StyleSheet.create({
  actionCard: {
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  amountText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  failureLine: {
    color: ACCENT_COLORS.finhite_red,
    fontSize: 13,
  },
  retryBtn: {
    backgroundColor: ACCENT_COLORS.finhite_blue,
    borderRadius: 10,
  },
  retryBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  processingCard: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  clockIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  processingSubtitle: {
    fontSize: 12,
    color: '#64748B',
  },
  processingAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  consentCard: {
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  consentLine: {
    color: '#1D4ED8',
    fontSize: 13,
  },
  consentBtn: {
    backgroundColor: ACCENT_COLORS.finhite_blue,
    borderRadius: 10,
  },
  consentBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
