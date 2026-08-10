import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetDragIndicator } from '@/components/ui/actionsheet';
import { SIPDetails } from './sip-details';
import { updateSIPOrderConsent, cancelSIP, fundKeys, type CancelSIPPayload } from '@/api/fund';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMessage } from '@/context/MessageContext';
import { IndividualFundHeader } from '@/components/portfolio/individual-fund-header';
import type { SipPlanStatusValue } from '@/enums/funds';
import { ConsentOtpDrawer } from '@/components/otp/consent-otp-drawer';
import { useMembersStore } from '@/stores/membersStore';

export type SIPOrder = {
  id: string,
  isActive: boolean;
  funds: { id: string; name: string; amount: number; logo: string }[];
  statusText: string;
  status: SipPlanStatusValue;
  lastInstallmentDate?: string;
  nextInstallmentDate?: string;
  numberOfInstallments: number;
  completedInstallments: number;
  isReviewCompleted: boolean;
  isConsentUpdated?: boolean;
  placedAt?: string;
  isLinkedToGoal?: boolean;
  goalName?: string;
  transactions: { id: string; fundId: string; amount: number; date: string, paymentStatus: string, statusText: string }[];
};

type Props = {
  sipOrder: SIPOrder;
  onPress?: (sipOrder: SIPOrder) => void;
};

export default function SIPCard({ sipOrder, onPress }: Props) {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [consentDrawerOpen, setConsentDrawerOpen] = useState(false);
  const currentMember = useMembersStore((s) => s.currentMember);
  const { showMessage } = useMessage()
  const queryClient = useQueryClient();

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

  const cancelSIPMutation = useMutation({
    mutationKey: fundKeys.sipCancel,
    mutationFn: cancelSIP,
    onSuccess() {
      showMessage({ type: "success", message: "SIP cancelled successfully" });
      queryClient.invalidateQueries({ queryKey: fundKeys.sipLists });
      handleClose();
    },
    onError(err: any) {
      showMessage({ type: "error", message: err?.message || "Failed to cancel SIP" });
    },
  })

  const handleSIPOrderConsentUpdate = () => {
    if (!currentMember?.id || !sipOrder?.id) return;
    setConsentDrawerOpen(true);
  }

  const handleConsentVerified = (consentId: string) => {
    setConsentDrawerOpen(false);
    SIPOrderConsentMutation.mutate({ orderId: sipOrder.id, consentId });
  }

  const handleCancelSIP = (payload: CancelSIPPayload) => {
    cancelSIPMutation.mutate({ orderId: sipOrder.id, ...payload });
  }

  return (
    <>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
        <VStack space="md" style={styles.card}>
          <VStack space="xs">
            {sipOrder.funds.map(f => (
              <IndividualFundHeader titleSize={12} fund={{ name: f.name, amcLogo: f.logo }} />
            ))}
          </VStack>
          <View style={styles.row}>
            <View style={styles.col}>
              <ThemedText type="small" style={styles.label}>Status</ThemedText>
              <ThemedText type="defaultSemiBold">{sipOrder.statusText}</ThemedText>
            </View>
          </View>
          <HStack space={"md"}>
            {sipOrder.isLinkedToGoal && (
              <View style={styles.goalBadge}>
                <ThemedText style={styles.goalBadgeText}>Goal: {sipOrder.goalName}</ThemedText>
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
          <SIPDetails
            sipOrder={sipOrder}
            onClose={handleClose}
            onOrderComplete={handleSIPOrderConsentUpdate}
            onCancelSIP={handleCancelSIP}
            cancelling={cancelSIPMutation.isPending}
          />
        </ActionsheetContent>
      </Actionsheet>

      {currentMember?.id ? (
        <ConsentOtpDrawer
          isOpen={consentDrawerOpen}
          onClose={() => setConsentDrawerOpen(false)}
          transactionType="SIP"
          investorId={currentMember.id}
          orderId={sipOrder.id}
          onVerified={handleConsentVerified}
          title="Confirm SIP with OTP"
        />
      ) : null}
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
