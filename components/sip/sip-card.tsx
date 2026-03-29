import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetDragIndicator } from '@/components/ui/actionsheet';
import { SIPDetails } from './sip-details';
import { updateSIPOrderConsent, fundKeys } from '@/api/fund'; 
import { useMutation, useQuery } from '@tanstack/react-query';
import { useMessage } from '@/context/MessageContext';

export type SIPOrder = {
  id: string,
  isActive: boolean;
  funds: { id: string; name: string; amount: number }[];
  statusText: string;
  lastInstallmentDate?: string;
  nextInstallmentDate?: string;
  numberOfInstallments: number;
  completedInstallments: number;
  isReviewCompleted: boolean;
  placedAt?: string;
  transactions: { id: string; fundId: string; amount: number; date: string, paymentStatus: string, statusText: string }[];
};

type Props = {
  sipOrder: SIPOrder;
  onPress?: (sipOrder: SIPOrder) => void;
};

export default function SIPCard({ sipOrder, onPress }: Props) {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const { showMessage } = useMessage()

  const handlePress = () => {
    setDrawerVisible(true);
    onPress?.(sipOrder);
  };

  const handleClose = () => {
    setDrawerVisible(false);
  };

  const SIPOrderConsentMutation = useMutation({
    mutationKey: fundKeys.sipUpdateConsent,
    mutationFn: updateSIPOrderConsent,
    onSuccess(data) {
      showMessage({ type: "info", message: "Successfully updated consent" })
      handleClose()
    },
    onError(data) {
      showMessage({ type: "error", message: data.name })
      handleClose()
    }
  })

  const handleSIPOrderConsentUpdate = () => {
    SIPOrderConsentMutation.mutate(sipOrder?.id)
  }

  return (
    <>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
        <VStack space="md" style={styles.card}>
          <ThemedText type="defaultSemiBold" style={styles.title}>{sipOrder.funds.map(f => f.name).join(', ')}</ThemedText>
          <View style={styles.row}>
            <View style={styles.col}>
              <ThemedText type="small" style={styles.label}>Installments</ThemedText>
              <ThemedText type="defaultSemiBold">{sipOrder.completedInstallments} / {sipOrder.numberOfInstallments}</ThemedText>
            </View>
            <View style={styles.col}>
              <ThemedText type="small" style={styles.label}>Status</ThemedText>
              <ThemedText type="defaultSemiBold">{sipOrder.statusText}</ThemedText>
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
          <SIPDetails sipOrder={sipOrder} onClose={handleClose} onOrderComplete={handleSIPOrderConsentUpdate} />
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
});
