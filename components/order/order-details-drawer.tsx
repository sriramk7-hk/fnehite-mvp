import { scheduledProcessingText } from "@/utils/purchase-allocation";
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { Divider } from '@/components/ui/divider';
import { Button, ButtonText } from '@/components/ui/button';
import { THEME_COLORS, ACCENT_COLORS, borderColor, backgroundActiveColorTouchableOpacity } from '@/constants/theme';
import { HStack } from '@/components/ui/hstack';
import { formatDateWithTime, getStatusColor, getStatusBg } from '@/utils/util';
import constants from '@/constants/constants';
import { IndividualFundHeader } from '../portfolio/individual-fund-header';

type Props = {
  order: any;
  loading?: boolean;
  onClose: () => void;
  onCompleteOrder?: (order: any) => void;
  onCompletePayment?: (order: any) => void;
};

const OrderCardDetails: React.FC<Props> = ({ order, onClose, onCompleteOrder, loading, onCompletePayment }) => {

  const isBundleOrder = order?.isBundleOrder;

  const handleCompleteOrder = () => {
    onCompleteOrder?.(order);
  };

  const handleCompletePayment = () => {
    onCompletePayment?.(order)
  }

  return (
    <View style={styles.container}>
      <View style={styles.scrollContent}>
        <VStack space="lg" style={styles.contentWrapper}>
          <VStack space="xs">
            <IndividualFundHeader fund={{ name: order?.fundName || 'Order Details', amcLogo: order?.logo }} />
            {order?.isLinkedToGoal && (
              <View style={styles.goalBadge}>
                <Text style={styles.goalBadgeText}>🎯 {order.goalName}</Text>
              </View>
            )}
          </VStack>

          <Divider />

          {/* Order Info Card */}
          <VStack space="sm" style={styles.infoCard}>
            <HStack style={styles.infoRow}>
              <Text style={styles.infoLabel}>Placed At</Text>
              <Text style={styles.infoValue}>{formatDateWithTime(order?.date)}</Text>
            </HStack>
            <View style={styles.infoSeparator} />
            <HStack style={styles.infoRow}>
              <Text style={styles.infoLabel}>Status</Text>
              <View style={[styles.statusPill, { backgroundColor: getStatusBg(order?.statusText) }]}>
                <View style={[styles.statusDot, { backgroundColor: getStatusColor(order?.statusText) }]} />
                <Text style={[styles.statusPillText, { color: getStatusColor(order?.statusText) }]}>{order?.statusText}</Text>
              </View>
            </HStack>
            {order?.isPaymentPending !== undefined && (
              <>
                <View style={styles.infoSeparator} />
                <HStack style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Payment</Text>
                  <View style={[styles.statusPill, { backgroundColor: order?.isPaymentCompleted ? '#dcfce7' : order?.isPaymentFailed ? '#fef2f2' : order?.isPaymentPending ? '#fef3c7' : '#fef2f2' }]}>
                    <View style={[styles.statusDot, { backgroundColor: order?.isPaymentCompleted ? '#16a34a' : order?.isPaymentFailed ? ACCENT_COLORS.finhite_red : order?.isPaymentPending ? '#f59e0b' : ACCENT_COLORS.finhite_red }]} />
                    <Text style={[styles.statusPillText, { color: order?.isPaymentCompleted ? '#16a34a' : order?.isPaymentFailed ? ACCENT_COLORS.finhite_red : order?.isPaymentPending ? '#f59e0b' : ACCENT_COLORS.finhite_red }]}>
                      {order?.isPaymentCompleted ? 'Completed' : order?.isPaymentFailed ? 'Failed' : order?.isPaymentPending ? 'Pending' : 'Not Paid'}
                    </Text>
                  </View>
                </HStack>
              </>
            )}
            {order?.isSIPPlanOrder && (
              <>
                <View style={styles.infoSeparator} />
                <HStack style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Type</Text>
                  <View style={[styles.statusPill, { backgroundColor: '#eff6ff' }]}>
                    <Text style={[styles.statusPillText, { color: '#2563eb' }]}>SIP Installment</Text>
                  </View>
                </HStack>
              </>
            )}
          </VStack>

          {order?.isAwaitingUnitsAllocation && (
            <VStack space="sm">
              <Text>Waiting for units allocation</Text>
              <Text>{order.isBundleOrder && !order.scheduledOn ? 'See scheduled processing dates below.' : scheduledProcessingText(order.scheduledOn)}</Text>
            </VStack>
          )}
          {/* Amount */}
          <VStack space="sm">
            <HStack style={styles.amountContainer}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>{constants.CURRENCY_SYMBOL}{order?.amount?.toLocaleString()}</Text>
            </HStack>

            {isBundleOrder && (
              <VStack space="xs" style={{ marginTop: 10 }}>
                <Text style={styles.sectionTitle}>Bundle Composition</Text>
                {order?.orders?.map((fund: any, index: number) => (
                  <View key={index} style={styles.fundItem}>
                    <VStack style={{ flex: 1 }}>
                      <Text numberOfLines={1} style={styles.fundName}>{fund.fundName}</Text>
                      <Text style={styles.fundStatus}>{fund.isAwaitingUnitsAllocation ? 'Waiting for units allocation' : fund.status}</Text>
                      {fund.isAwaitingUnitsAllocation && <Text style={styles.fundStatus}>{scheduledProcessingText(fund.scheduledOn)}</Text>}
                    </VStack>
                    <Text style={styles.fundAmount}>{constants.CURRENCY_SYMBOL}{fund.amount?.toLocaleString()}</Text>
                  </View>
                ))}
              </VStack>
            )}
          </VStack>
          {!order?.isPaymentCompleted && (order?.isFailed && order?.isPaymentFailed ? (
            <Button onPress={handleCompletePayment} disabled={loading} style={[styles.completeButton, styles.singleButton]}>
              <ButtonText style={styles.buttonText}>
                {loading ? 'Processing...' : 'Retry Purchase'}
              </ButtonText>
            </Button>
          ) : (order?.isPaymentPending || order?.isPaymentFailed || !order?.isSIPPlanOrder) && (
            <HStack space="md" style={styles.buttonRow}>
              {(order?.isPaymentPending || order?.isPaymentFailed) && (
                <Button onPress={handleCompletePayment} disabled={loading} style={[styles.completeButton, styles.buttonFlex]}>
                  <ButtonText style={styles.buttonText}>
                    {loading ? 'Processing...' : order?.isPaymentFailed ? 'Retry Payment' : 'Complete Payment'}
                  </ButtonText>
                </Button>
              )}
              {!order?.isSIPPlanOrder && (
                <Button onPress={handleCompleteOrder} disabled={loading} style={[styles.completeButton, styles.buttonFlex]}>
                  <ButtonText style={styles.buttonText}>
                    {loading ? 'Processing...' : 'Complete Order'}
                  </ButtonText>
                </Button>
              )}
            </HStack>
          ))}
        </VStack>
      </View>
    </View>
  );
};

export { OrderCardDetails };


const styles = StyleSheet.create({
  container: {
    paddingTop: 18,
    width: '100%',
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  contentWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  goalBadge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    marginTop: 4,
  },
  goalBadgeText: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  infoRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 13,
    color: '#9ca3af',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '600',
  },
  infoSeparator: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginVertical: 4,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  } as any,
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  amountContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  totalLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '800',
    color: THEME_COLORS[500],
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  fundItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: backgroundActiveColorTouchableOpacity,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: borderColor,
    marginBottom: 10,
  },
  fundName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 2,
  },
  fundStatus: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '600',
  },
  fundAmount: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
  },
  completeButton: {
    backgroundColor: THEME_COLORS[500],
    height: 56,
    borderRadius: 18,
    shadowColor: THEME_COLORS[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonRow: {
    marginTop: 20,
  },
  buttonFlex: {
    flex: 1,
  },
  singleButton: {
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
  }
});
