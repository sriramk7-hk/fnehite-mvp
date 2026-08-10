import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Pressable, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Divider } from '@/components/ui/divider';
import { ACCENT_COLORS } from '@/constants/theme';
import constants from '@/constants/constants';
import { formatDateWithTime, getStatusColor } from '@/utils/util';
import { Image } from '@/components/ui/image';
import type { SIPOrder } from './sip-card';
import { Button, ButtonText } from '../ui/button';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from '@/components/ui/modal';
import { Input, InputField } from '@/components/ui/input';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  SIP_PLAN_STATUS,
  SIP_CANCELLATION_CODE,
  SIP_CANCELLATION_CODE_LABELS,
  type SipPlanStatusValue,
  type SipCancellationCodeValue,
} from '@/enums/funds';
import type { CancelSIPPayload } from '@/api/fund';

type Props = {
  sipOrder: SIPOrder;
  onClose: () => void;
  onOrderComplete: () => void;
  onCancelSIP: (payload: CancelSIPPayload) => void;
  cancelling?: boolean;
};

const drawerHeight = Dimensions.get('window').height - 280;

const CANCELLABLE_STATUSES: SipPlanStatusValue[] = [
  SIP_PLAN_STATUS.CREATED,
  SIP_PLAN_STATUS.ACTIVE,
  SIP_PLAN_STATUS.CONFIRMED,
  SIP_PLAN_STATUS.SUBMITTED,
  SIP_PLAN_STATUS.REVIEW_COMPLETED,
];

const CUSTOM_REASON_MIN = 3;
const CUSTOM_REASON_MAX = 140;

const formatInstallmentDate = (date: string | Date | undefined) => {
  if (!date) return 'Not scheduled';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return 'Not scheduled';
  return formatDateWithTime(date);
};




const SIPDetails: React.FC<Props> = ({ sipOrder, onClose, onOrderComplete, onCancelSIP, cancelling }) => {
  const totalInvested = sipOrder.funds.reduce((sum, f) => sum + (f.amount || 0), 0);

  const canCancel = CANCELLABLE_STATUSES.includes(sipOrder.status);

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState<SipCancellationCodeValue | null>(null);
  const [customReason, setCustomReason] = useState('');

  const cancellationOptions = useMemo(
    () => Object.entries(SIP_CANCELLATION_CODE_LABELS) as [SipCancellationCodeValue, string][],
    []
  );

  const isCustom = selectedCode === SIP_CANCELLATION_CODE.CUSTOM_REASON;
  const trimmedReason = customReason.trim();
  const customReasonValid = trimmedReason.length >= CUSTOM_REASON_MIN && trimmedReason.length <= CUSTOM_REASON_MAX;
  const canConfirm = Boolean(selectedCode) && (!isCustom || customReasonValid);

  const openCancelModal = () => {
    setSelectedCode(null);
    setCustomReason('');
    setCancelModalOpen(true);
  };
  const closeCancelModal = () => {
    if (cancelling) return;
    setCancelModalOpen(false);
  };

  const handleConfirmCancel = () => {
    if (!selectedCode || !canConfirm) return;
    onCancelSIP({
      cancellationCode: selectedCode,
      ...(isCustom ? { cancellationReason: trimmedReason } : {}),
    });
  };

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
                    <Image height={50} width={50} resizeMode='center' source={{ uri: fund.logo }} />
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
                <ThemedText style={[styles.scheduleValue, styles.scheduleHighlight]}>{formatInstallmentDate(sipOrder.nextInstallmentDate)}</ThemedText>
              </VStack>
              <VStack style={styles.scheduleItem}>
                <ThemedText style={styles.scheduleLabel}>Last Installment</ThemedText>
                <ThemedText style={styles.scheduleValue}>{formatInstallmentDate(sipOrder.lastInstallmentDate)}</ThemedText>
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
                </HStack>
              </View>
            ))}
          </VStack>

          {/* Action */}
          {sipOrder.isReviewCompleted && !sipOrder.isConsentUpdated && (
            <Button onPress={onOrderComplete} style={styles.completeButton}>
              <ButtonText style={styles.buttonText}>Complete Order</ButtonText>
            </Button>
          )}

          {canCancel && (
            <Button onPress={openCancelModal} style={styles.cancelButton}>
              <ButtonText style={styles.cancelButtonText}>Cancel SIP</ButtonText>
            </Button>
          )}

        </VStack>
      </ScrollView>

      <Modal isOpen={cancelModalOpen} onClose={closeCancelModal} size="md">
        <ModalBackdrop />
        <ModalContent className="rounded-3xl bg-white">
          <ModalHeader className="border-b border-slate-100 pb-4">
            <VStack>
              <ThemedText style={styles.modalTitle}>Cancel this SIP?</ThemedText>
              <ThemedText style={styles.modalSubtitle}>Future installments will stop. Pick a reason to continue.</ThemedText>
            </VStack>
          </ModalHeader>

          <ModalBody style={{ maxHeight: 380 }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <VStack space="sm">
                {cancellationOptions.map(([code, label]) => {
                  const isSelected = selectedCode === code;
                  return (
                    <Pressable
                      key={code}
                      onPress={() => setSelectedCode(code)}
                      style={[styles.reasonItem, isSelected && styles.reasonItemSelected]}
                    >
                      <HStack style={styles.reasonRow}>
                        <ThemedText style={[styles.reasonLabel, isSelected && styles.reasonLabelSelected]}>{label}</ThemedText>
                        <MaterialCommunityIcons
                          name={isSelected ? 'check-circle' : 'circle-outline'}
                          size={22}
                          color={isSelected ? ACCENT_COLORS.finhite_red : '#cbd5e1'}
                        />
                      </HStack>
                    </Pressable>
                  );
                })}

                {isCustom && (
                  <VStack space="xs" style={styles.customReasonWrap}>
                    <ThemedText style={styles.customReasonLabel}>Tell us more</ThemedText>
                    <Input variant="outline" size="md">
                      <InputField
                        placeholder="Type your reason..."
                        value={customReason}
                        onChangeText={setCustomReason}
                        maxLength={CUSTOM_REASON_MAX}
                        multiline
                      />
                    </Input>
                    <ThemedText style={styles.customReasonHint}>
                      {trimmedReason.length}/{CUSTOM_REASON_MAX} (min {CUSTOM_REASON_MIN})
                    </ThemedText>
                  </VStack>
                )}
              </VStack>
            </ScrollView>
          </ModalBody>

          <ModalFooter className="mt-4">
            <Button variant="outline" action="secondary" onPress={closeCancelModal} isDisabled={cancelling} className="flex-1">
              <ButtonText>Keep SIP</ButtonText>
            </Button>
            <Button
              onPress={handleConfirmCancel}
              isDisabled={!canConfirm || cancelling}
              style={[styles.confirmCancelButton, (!canConfirm || cancelling) && styles.confirmCancelDisabled]}
              className="flex-1"
            >
              {cancelling ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ButtonText style={styles.buttonText}>Cancel SIP</ButtonText>
              )}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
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
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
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
    minHeight: 52,
  },
  cancelButton: {
    backgroundColor: ACCENT_COLORS.finhite_red,
    borderRadius: 14,
    paddingVertical: 20,
    marginTop: 8,
    minHeight: 60,
  },
  cancelButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  // Cancel modal
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  reasonItem: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    backgroundColor: '#f8fafc',
  },
  reasonItemSelected: {
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  reasonRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  reasonLabel: {
    fontSize: 14,
    color: '#334155',
    flex: 1,
  },
  reasonLabelSelected: {
    color: '#7f1d1d',
    fontWeight: '600',
  },
  customReasonWrap: {
    marginTop: 6,
  },
  customReasonLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },
  customReasonHint: {
    fontSize: 11,
    color: '#94a3b8',
    alignSelf: 'flex-end',
  },
  confirmCancelButton: {
    backgroundColor: ACCENT_COLORS.finhite_red,
    borderRadius: 12,
  },
  confirmCancelDisabled: {
    opacity: 0.5,
  },
});
