import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import { ProgressBar } from '@/components/ui/progress-bar';
import { ACCENT_COLORS } from '@/constants/theme';
import constants from '@/constants/constants';
import { formatDateWithTime, getStatusColor } from '@/utils/util';

import type { SIPOrder } from './sip-card';
import { Button, ButtonText } from '../ui/button';

type Props = {
  sipOrder: SIPOrder;
  onClose: () => void;
  onOrderComplete: () => void;
};

const drawerHeight = Dimensions.get('window').height - 280;




const SIPDetails: React.FC<Props> = ({ sipOrder, onClose, onOrderComplete }) => {
  const progress = sipOrder.numberOfInstallments > 0 ? (sipOrder.completedInstallments / sipOrder.numberOfInstallments) : 0;
  const totalInvested = sipOrder.funds.reduce((sum, f) => sum + (f.amount || 0), 0);

  return (
    <View style={[styles.container, { height: drawerHeight }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <VStack space="lg">

          {/* Header */}
          <VStack space="xs">
            <ThemedText style={styles.sectionHeading}>SIP Plan</ThemedText>
            {sipOrder.isLinkedToGoal && (
              <View style={styles.goalBadge}>
                <ThemedText style={styles.goalBadgeText}>🎯 {sipOrder.goalName}</ThemedText>
              </View>
            )}
          </VStack>

          {/* Funds Breakdown */}
          <VStack space="sm" style={styles.card}>
            <ThemedText style={styles.cardTitle}>Funds</ThemedText>
            {sipOrder.funds.map((fund, i) => (
              <View key={fund.id || i}>
                <HStack style={styles.fundRow}>
                  <View style={styles.fundIconWrap}>
                    <ThemedText style={styles.fundIcon}>{fund.name.charAt(0).toUpperCase()}</ThemedText>
                  </View>
                  <View style={styles.fundInfo}>
                    <ThemedText style={styles.fundName} numberOfLines={2}>{fund.name}</ThemedText>
                  </View>
                  <ThemedText style={styles.fundAmount}>{constants.CURRENCY_SYMBOL}{fund.amount.toLocaleString()}</ThemedText>
                </HStack>
                {i < sipOrder.funds.length - 1 && <Divider style={styles.fundDivider} />}
              </View>
            ))}
            <Divider style={styles.fundDivider} />
            <HStack style={styles.totalRow}>
              <ThemedText style={styles.totalLabel}>Total per installment</ThemedText>
              <ThemedText style={styles.totalValue}>{constants.CURRENCY_SYMBOL}{totalInvested.toLocaleString()}</ThemedText>
            </HStack>
          </VStack>

          {/* Progress */}
          <VStack space="sm" style={styles.card}>
            <HStack style={styles.progressHeader}>
              <ThemedText style={styles.cardTitle}>Installment Progress</ThemedText>
              <ThemedText style={styles.progressCount}>{sipOrder.completedInstallments} / {sipOrder.numberOfInstallments}</ThemedText>
            </HStack>
            <ProgressBar percent={progress * 100} width={undefined} height={8} style={styles.progressBarFull} />
          </VStack>

          {/* Schedule Details */}
          <VStack space="sm" style={styles.card}>
            <ThemedText style={styles.cardTitle}>Schedule</ThemedText>
            <HStack style={styles.scheduleRow}>
              <VStack style={styles.scheduleItem}>
                <ThemedText style={styles.scheduleLabel}>Status</ThemedText>
                <View style={[styles.statusPill, { backgroundColor: sipOrder.isActive ? '#dcfce7' : '#fef2f2' }]}>
                  <View style={[styles.statusDot, { backgroundColor: sipOrder.isActive ? '#16a34a' : ACCENT_COLORS.finhite_red }]} />
                  <ThemedText style={[styles.statusPillText, { color: sipOrder.isActive ? '#16a34a' : ACCENT_COLORS.finhite_red }]}>{sipOrder.statusText}</ThemedText>
                </View>
              </VStack>
              <VStack style={styles.scheduleItem}>
                <ThemedText style={styles.scheduleLabel}>Started</ThemedText>
                <ThemedText style={styles.scheduleValue}>{formatDateWithTime(sipOrder.placedAt)}</ThemedText>
              </VStack>
            </HStack>
            <Divider style={styles.scheduleDivider} />
            <HStack style={styles.scheduleRow}>
              <VStack style={styles.scheduleItem}>
                <ThemedText style={styles.scheduleLabel}>Next Installment</ThemedText>
                <ThemedText style={[styles.scheduleValue, styles.scheduleHighlight]}>{formatDateWithTime(sipOrder.nextInstallmentDate)}</ThemedText>
              </VStack>
              <VStack style={styles.scheduleItem}>
                <ThemedText style={styles.scheduleLabel}>Last Installment</ThemedText>
                <ThemedText style={styles.scheduleValue}>{formatDateWithTime(sipOrder.lastInstallmentDate)}</ThemedText>
              </VStack>
            </HStack>
          </VStack>

          {/* Transactions */}
          <VStack space="sm" style={styles.card}>
            <HStack style={styles.progressHeader}>
              <ThemedText style={styles.cardTitle}>Transactions</ThemedText>
              <ThemedText style={styles.txCount}>{sipOrder.transactions.length}</ThemedText>
            </HStack>

            {sipOrder.transactions.length === 0 && (
              <View style={styles.emptyTx}>
                <ThemedText style={styles.emptyTxText}>No transactions yet</ThemedText>
              </View>
            )}

            {sipOrder.transactions.map((tx, i) => (
              <View key={tx.id || i} style={styles.txCard}>
                <HStack style={styles.txHeader}>
                  <ThemedText style={styles.txDate}>{formatDateWithTime(tx.date)}</ThemedText>
                  <ThemedText style={styles.txAmount}>{constants.CURRENCY_SYMBOL}{tx.amount.toLocaleString()}</ThemedText>
                </HStack>
                <HStack style={styles.txFooter}>
                  <View style={[styles.txStatusPill, { backgroundColor: getStatusColor(tx.statusText) + '18' }]}>
                    <ThemedText style={[styles.txStatusText, { color: getStatusColor(tx.statusText) }]}>{tx.statusText}</ThemedText>
                  </View>
                  <ThemedText style={[styles.txPaymentStatus, { color: getStatusColor(tx.paymentStatus) }]}>
                    Payment: {tx.paymentStatus || '—'}
                  </ThemedText>
                </HStack>
              </View>
            ))}
          </VStack>

          {/* Action */}
          {sipOrder.isReviewCompleted && (
            <Button onPress={onOrderComplete} style={styles.completeButton}>
              <ButtonText style={styles.buttonText}>Complete Order</ButtonText>
            </Button>
          )}

        </VStack>
      </ScrollView>
    </View>
  );
};

export { SIPDetails };

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    paddingBottom: 20,
    width: '100%',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: '700',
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
  },
  goalBadgeText: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '600',
  },

  // Card shared
  card: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Funds
  fundRow: {
    alignItems: 'center',
    paddingVertical: 8,
    gap: 10,
  },
  fundIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fundIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0284c7',
  },
  fundInfo: {
    flex: 1,
  },
  fundName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
  },
  fundAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  fundDivider: {
    marginVertical: 2,
    backgroundColor: '#e5e7eb',
  },
  totalRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
  },
  totalValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },

  // Progress
  progressHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16a34a',
  },
  progressBarFull: {
    width: '100%',
    borderRadius: 6,
  } as any,

  // Schedule
  scheduleRow: {
    justifyContent: 'space-between',
    gap: 20,
  },
  scheduleItem: {
    flex: 1,
    gap: 4,
  },
  scheduleLabel: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  scheduleValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  scheduleHighlight: {
    color: ACCENT_COLORS.finhite_blue,
  },
  scheduleDivider: {
    marginVertical: 6,
    backgroundColor: '#e5e7eb',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // Transactions
  txCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9ca3af',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  emptyTx: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyTxText: {
    fontSize: 13,
    color: '#9ca3af',
  },
  txCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  txHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  txDate: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  txAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  txFooter: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txStatusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  txStatusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  txPaymentStatus: {
    fontSize: 11,
    fontWeight: '500',
  },

  // Button
  completeButton: {
    backgroundColor: ACCENT_COLORS.finhite_green,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
