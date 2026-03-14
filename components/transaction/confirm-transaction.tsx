import React, { useRef, useState } from "react";
import { View, StyleSheet, Animated, PanResponder, LayoutChangeEvent } from "react-native";
import * as Haptics from 'expo-haptics';
import { Surface } from "@/components/ui/surface";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { ThemedText } from "@/components/themed-text";
import { Text } from "@/components/ui/text";
import { THEME_COLORS } from "@/constants/theme";
import BackgroundGradient from '@/components/ui/background-gradient';
import SuccessModal from '@/components/ui/success-modal';
import { Entypo } from '@expo/vector-icons';
import { useMembersStore, useOrdersStore } from '@/stores';
import constants from "@/constants/constants"
import { ORDER_TYPE } from "@/constants/fund";
import BundleConstituents from '@/components/portfolio/bundle-constituents';
import { useMutation } from '@tanstack/react-query';
import { createMFLumpsumOrder } from '@/api/purchase';
import { useMessage } from "@/context/MessageContext";
import { router } from "expo-router";

type ConfirmTransactionProps = {
  onConfirm?: () => void;
};

function SwipeToConfirm({ onConfirm, confirmed, loading }: { onConfirm?: () => void, confirmed: boolean, loading: boolean }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const trackWidth = useRef(0);
  const thumbWidth = 56;

  // Reset slider if confirmed becomes false
  React.useEffect(() => {
    if (!confirmed) {
      translateX.setValue(0);
    }
  }, [confirmed]);

  const maxTranslate = () => Math.max(0, trackWidth.current - thumbWidth - 8);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !confirmed,
      onMoveShouldSetPanResponder: () => !confirmed,
      onPanResponderMove: (e, gestureState) => {
        const x = Math.min(Math.max(0, gestureState.dx), maxTranslate());
        translateX.setValue(x);
      },
      onPanResponderRelease: (e, gestureState) => {
        const reached = gestureState.dx >= maxTranslate() * 0.85;
        if (reached) {
          Animated.timing(translateX, { toValue: maxTranslate(), duration: 180, useNativeDriver: false }).start(async () => {
            // success haptic
            try {
              await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } catch (e) {
              /* ignore haptic errors on unsupported devices */
            }
            onConfirm && onConfirm();
          });
        } else {
          Animated.timing(translateX, { toValue: 0, duration: 180, useNativeDriver: false }).start();
        }
      },
    })
  ).current;

  const onLayout = (e: LayoutChangeEvent) => {
    trackWidth.current = e.nativeEvent.layout.width;
  };

  return (
    <View style={styles.swipeContainer} onLayout={onLayout}>
      <BackgroundGradient style={styles.swipeTrack}>
        <Text size="2xl" style={styles.swipeText}>{!loading ? confirmed ? 'Confirmed' : 'Slide to confirm' : "Processing"}</Text>
        <Animated.View
          style={[styles.thumb, { transform: [{ translateX }] }]}
          {...panResponder.panHandlers}
        >
          <Entypo name="rocket" size={34} color="white" />
        </Animated.View>
      </BackgroundGradient>
    </View>
  );
}

function SIPInfo({ data }: { data: any }) {
  return (
    <VStack space="sm">
      <Text style={styles.itemMeta}>Current NAV • {data.fund.analytics.nav}</Text>
      <Text style={styles.itemMeta}>Orders will be executed {data.selectedSIPScheme.frequencyText} for {data.installments} installments starting from today.</Text>
    </VStack>
  )
}

function LumpsumInfo({ data }: { data: any }) {
  return (
    <VStack space="md">
      <Text style={styles.itemMeta}>Current NAV • {data.fund.analytics.nav}</Text>
    </VStack>
  )
}

export function ConfirmTransaction({ onConfirm }: ConfirmTransactionProps) {

  let orders = useOrdersStore.getState().currentOrders
  const tx = {
    items: orders,
    total: orders.reduce((accumulator: any, order: any) => {
      return accumulator + parseInt(order.amount);
    }, 0),
    fees: 0,
    networkFee: 0,
    note: '',
  };

  let currentMember = useMembersStore.getState().currentMember

  const [showSuccess, setShowSuccess] = useState(false);
  const { showMessage } = useMessage()

  // Mutation for creating MF Lumpsum Order
  const lumpsumMutation = useMutation({
    mutationFn: createMFLumpsumOrder,
    onSuccess: (data: any) => {
      setShowSuccess(true);
      handleNavigatePayment(data.orderId, data.transactionId, ORDER_TYPE.LUMPSUM);
      onConfirm && onConfirm();
    },
    onError: (error: any) => {
      // Optionally handle error, e.g., show a toast
      showMessage({ message: "Order failed", type: "error" });
    },
  });
 
  const handleConfirmOrder = () => {
      // For demo, only handle LUMPSUM type. Extend as needed for SIP, etc.
      const lumpsumOrder = tx.items.find((it: any) => it.investmentType === ORDER_TYPE.LUMPSUM);
      if (lumpsumOrder) {
        lumpsumMutation.mutate({
          investorId: currentMember?.id,
          isin: lumpsumOrder.fund.isin,
          amount: lumpsumOrder.amount,
        });
      } else {
        setShowSuccess(true);
        onConfirm && onConfirm();
      }
  }

  const handleNavigatePayment = (orderId: string, transactionId: string, investmentType: string) => {
    router.push({ pathname: "/(payments)/confirm-payment", params: { orderId, transactionId, investmentType } })
  }

  return (
    <VStack space="lg">
      <Surface style={styles.surface}>
        <VStack space="md">
          <ThemedText type="subtitle">Order summary</ThemedText>
          <VStack space="sm">
            {tx.items?.map((it: any, ind: number) => (
              <VStack space="sm" key={ind}>
                <HStack key={ind} className="justify-between items-start">
                  <VStack className="w-[70%]">
                    <Text style={styles.itemTitle}>{it.fund.name}</Text>
                  </VStack>
                  <VStack className="w-[20%]">
                    <Text style={styles.itemAmount}>{constants.CURRENCY_SYMBOL}{(it.amount ?? 0).toFixed(2)}</Text>
                  </VStack>
                </HStack>
                <VStack>
                  {
                      it.investmentType === ORDER_TYPE.SIP ?
                        <SIPInfo data={it} />
                      : it.investmentType === ORDER_TYPE.LUMPSUM ? 
                        <LumpsumInfo data={it} />
                      : it.investmentType === ORDER_TYPE.PREMADE ?
                        <BundleConstituents constituents={it.bundleConstituents || []} totalAmount={Number(it.amount) || 0} />
                      : null
                    }
                </VStack>
              </VStack>
            ))}

            <View style={styles.divider} />

            <HStack className="justify-between">
              <Text style={styles.summaryLabel}>Fees</Text>
              <Text style={styles.summaryValue}>{constants.CURRENCY_SYMBOL}{(tx.fees ?? 0).toFixed(2)}</Text>
            </HStack>

            <HStack className="justify-between">
              <Text style={styles.summaryLabel}>Network fee</Text>
              <Text style={styles.summaryValue}>{constants.CURRENCY_SYMBOL}{(tx.networkFee ?? 0).toFixed(2)}</Text>
            </HStack>

            <HStack className="justify-between">
              <ThemedText type="subtitle">Total</ThemedText>
              <ThemedText type="subtitle">{constants.CURRENCY_SYMBOL}{(tx.total ?? 0).toFixed(2)}</ThemedText>
            </HStack>

            {tx.note && <Text style={styles.note}>{tx.note}</Text>}
          </VStack>
        </VStack>
      </Surface>

      {/* Use key to force remount and reset slider state */}
      <SwipeToConfirm loading={lumpsumMutation.isPending} confirmed={lumpsumMutation.isPending ? lumpsumMutation.isPending : showSuccess} onConfirm={handleConfirmOrder} />

      <SuccessModal loading={lumpsumMutation.isPending} visible={showSuccess} durationSeconds={2} message="Transaction confirmed" onDismiss={() => setShowSuccess(false)} />
    </VStack>
  );
}

export default ConfirmTransaction;

const styles = StyleSheet.create({
  surface: {
    padding: 16,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  itemMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  itemAmount: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: "right"
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 10,
    borderRadius: 1,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#444'
  },
  summaryValue: {
    fontSize: 14,
    color: '#444'
  },
  note: {
    fontSize: 12,
    color: '#777',
    marginTop: 8,
  },
  swipeContainer: {
    marginTop: 12,
  },
  swipeTrack: {
    height: 72,
    borderRadius: 999,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  swipeText: {
    position: 'absolute',
    alignSelf: 'center',
    color: '#4b5563',
    fontWeight: '600',
  },
  thumb: {
    position: 'absolute',
    left: 4,
    width: 58,
    height: 58,
    borderRadius: 999,
    backgroundColor: THEME_COLORS[500],
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
});