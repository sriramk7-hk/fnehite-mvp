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

type TransactionItem = {
  id?: string | number;
  name: string;
  type?: string; // SIP, MF, etc
  units?: number;
  amount?: number;
  nav?: number;
};

type ConfirmTransactionProps = {
  transaction?: {
    items?: TransactionItem[];
    total?: number;
    fees?: number;
    networkFee?: number;
    note?: string;
  };
  onConfirm?: () => void;
};

function SwipeToConfirm({ onConfirm }: { onConfirm?: () => void }) {
  const [confirmed, setConfirmed] = useState(false);
  const translateX = useRef(new Animated.Value(0)).current;
  const trackWidth = useRef(0);
  const thumbWidth = 56;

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
            setConfirmed(true);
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
            <Text size="2xl" style={styles.swipeText}>{confirmed ? 'Confirmed' : 'Slide to confirm'}</Text>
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

export function ConfirmTransaction({ transaction, onConfirm }: ConfirmTransactionProps) {
  const tx = transaction ?? {
    items: [
      { id: 1, name: 'SIP - Bluechip Fund', type: 'SIP', units: 10, amount: 1500, nav: 150 },
      { id: 2, name: 'Mutual Fund - Growth', type: 'MF', units: 2, amount: 2000, nav: 1000 },
    ],
    total: 3500,
    fees: 5,
    networkFee: 0.23,
    note: 'Order will execute at next NAV',
  };

  const total = tx.total ?? tx.items?.reduce((s, it) => s + (it.amount || 0), 0);
  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <VStack space="lg">
      <Surface style={styles.surface}>
        <VStack space="md">
          <ThemedText type="subtitle">Order summary</ThemedText>
          <VStack space="sm">
            {tx.items?.map((it) => (
              <HStack key={String(it.id)} className="justify-between items-center">
                <VStack>
                  <Text style={styles.itemTitle}>{it.name}</Text>
                  <Text style={styles.itemMeta}>{it.type} • {it.units} units • NAV {it.nav}</Text>
                </VStack>
                <Text style={styles.itemAmount}>₹{(it.amount ?? 0).toFixed(2)}</Text>
              </HStack>
            ))}

            <View style={styles.divider} />

            <HStack className="justify-between">
              <Text style={styles.summaryLabel}>Fees</Text>
              <Text style={styles.summaryValue}>₹{(tx.fees ?? 0).toFixed(2)}</Text>
            </HStack>

            <HStack className="justify-between">
              <Text style={styles.summaryLabel}>Network fee</Text>
              <Text style={styles.summaryValue}>₹{(tx.networkFee ?? 0).toFixed(2)}</Text>
            </HStack>

            <HStack className="justify-between">
              <ThemedText type="subtitle">Total</ThemedText>
              <ThemedText type="subtitle">₹{(total ?? 0).toFixed(2)}</ThemedText>
            </HStack>

            <Text style={styles.note}>{tx.note}</Text>
          </VStack>
        </VStack>
      </Surface>

      <SwipeToConfirm onConfirm={() => {
        setShowSuccess(true);
        onConfirm && onConfirm();
      }} />

      <SuccessModal visible={showSuccess} durationSeconds={2} message="Transaction confirmed" onDismiss={() => setShowSuccess(false)} />
    </VStack>
  );
}

export default ConfirmTransaction;

const styles = StyleSheet.create({
  surface: {
    padding: 16,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  itemMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  itemAmount: {
    fontSize: 16,
    fontWeight: '700',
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