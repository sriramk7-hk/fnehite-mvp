import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { VStack } from '@/components/ui/vstack';
import { Surface } from '@/components/ui/surface';
import { Text } from '@/components/ui/text';
import { ThemedText } from '@/components/themed-text';
import constants from '@/constants/constants';
import SwipeToConfirm from '@/components/ui/swipe-to-confirm';
import SuccessModal from '@/components/ui/success-modal';
import { useRedemptionStore } from '@/stores/redemption-store';
import { useMutation } from '@tanstack/react-query';
import { useMessage } from '@/context/MessageContext';
import { useRouter } from 'expo-router';
import { completeMFRedemption } from '@/api/purchase';
import { ScreenLayout } from '@/components/ui/screen-layout';

const SellLumpsumOrder: React.FC = () => {
  const order = useRedemptionStore((s: any) => s.order);
  const clearOrder = useRedemptionStore((s: any) => s.clearOrder);
  const [confirmed, setConfirmed] = useState(false);
  const { showMessage } = useMessage();
  const router = useRouter();
  const mutation = useMutation({
    mutationFn: (payload: any) => completeMFRedemption(payload),
    onError: (err: any) => {
      showMessage({ type: 'error', message: (err as any)?.message || 'Redemption failed' });
    },
    onSuccess: (data: any) => {
      setConfirmed(true);
    }
  });

  const handleOnSuccessModalDismiss = () => {
    setConfirmed(false);
    router.replace('/(portfolio)/member-investment');
    clearOrder();
  }

  if (!order) {
    return (
      <VStack space="md" style={styles.wrapper}>
        <Text>No redemption order found.</Text>
      </VStack>
    );
  }

  const handleConfirm = async () => {
    if (!order?.orderId) {
      showMessage({ type: 'error', message: 'Missing order id' });
      return;
    }
    mutation.mutate({ orderId: order.orderId });
  };

  return (
    <ScreenLayout>
        <VStack space="lg">
            <Surface style={styles.surface}>
                <VStack space="md">
                <ThemedText type="subtitle">Confirm Sell Order</ThemedText>
                <VStack>
                    <Text style={styles.label}>Fund</Text>
                    <Text style={styles.value}>{order.fundName}</Text>
                </VStack>
                <VStack>
                    <Text style={styles.label}>ISIN</Text>
                    <Text style={styles.value}>{order.isin}</Text>
                </VStack>

                <View style={styles.row}>
                    <VStack>
                    <Text style={styles.label}>Amount</Text>
                    <Text style={styles.value}>{constants.CURRENCY_SYMBOL}{(order.amount ?? 0).toFixed(2)}</Text>
                    </VStack>
                </View>
                </VStack>
            </Surface>

            <SwipeToConfirm loading={mutation.isPending} confirmed={confirmed} onConfirm={handleConfirm} />

            <SuccessModal loading={mutation.isPending} visible={confirmed}  message="Sell order confirmed" onDismiss={handleOnSuccessModalDismiss} />
        </VStack>
    </ScreenLayout>
  );
};

export default SellLumpsumOrder;

const styles = StyleSheet.create({
  wrapper: {
    padding: 0,
  },
  surface: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
  },
});
