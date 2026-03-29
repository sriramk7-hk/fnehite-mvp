import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { Divider } from '@/components/ui/divider';
import { ProgressBar } from '@/components/ui/progress-bar';

import type { SIPOrder } from './sip-card';
import { Button, ButtonText } from '../ui/button';

type Props = {
  sipOrder: SIPOrder;
  onClose: () => void;
  onOrderComplete: () => void;
};

const SIPDetails: React.FC<Props> = ({ sipOrder, onClose, onOrderComplete }) => {
  const progress = sipOrder.numberOfInstallments > 0 ? (sipOrder.completedInstallments / sipOrder.numberOfInstallments) : 0;

  return (
    <View style={styles.container}>
      <VStack space="md">
        <ThemedText style={styles.title}>{sipOrder.funds.map(f => f.name).join(', ')}</ThemedText>
        <Divider />
        <VStack>
          <ThemedText style={styles.label}>Installment Progress ({sipOrder.completedInstallments}/{sipOrder.numberOfInstallments})</ThemedText>
          <ProgressBar percent={progress * 100} />
        </VStack>
        <VStack>
          <ThemedText style={styles.label}>Status</ThemedText>
          <ThemedText>{sipOrder.statusText}</ThemedText>
        </VStack>
        <VStack space={"lg"}>
          <ThemedText style={styles.label}>Transactions</ThemedText>
          {sipOrder.transactions.length === 0 && <ThemedText>No transactions yet.</ThemedText>}
          {sipOrder.transactions.length > 0 && sipOrder.transactions.map(tx => (
            <VStack key={tx.id} style={styles.txRow}>
              <ThemedText>{tx.date} - {tx.amount} ({tx.statusText})</ThemedText>
              <ThemedText>Payment Status: ({tx.paymentStatus || "-"})</ThemedText>
            </VStack>
          ))}
          {
            sipOrder.isReviewCompleted ?
              <Button onPress={onOrderComplete}>
                <ButtonText>Complete Order</ButtonText>
              </Button>
            : null
          }
        </VStack>
      </VStack>
    </View>
  );
};

export { SIPDetails };

const styles = StyleSheet.create({
  container: {
    paddingTop: 18,
    paddingBottom: 40,
    paddingHorizontal: 16,
    width: '100%',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  txRow: {
    marginBottom: 4,
  },
});
