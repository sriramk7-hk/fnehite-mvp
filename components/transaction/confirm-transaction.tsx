import React, { useRef, useState } from "react";
import { View, StyleSheet, Animated, PanResponder, LayoutChangeEvent } from "react-native";
import * as Haptics from 'expo-haptics';
import { Surface } from "@/components/ui/surface";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { ThemedText } from "@/components/themed-text";
import { Text } from "@/components/ui/text";
import { FINHITE_LIGHT } from "@/constants/theme";
import SwipeToConfirm from '@/components/ui/swipe-to-confirm';
import SuccessModal from '@/components/ui/success-modal';
import { Entypo } from '@expo/vector-icons';
import { useMembersStore, useOrdersStore } from '@/stores';
import constants from "@/constants/constants"
import { ORDER_TYPE } from "@/constants/fund";
import BundleConstituents from '@/components/portfolio/bundle-constituents';
import { useMutation } from '@tanstack/react-query';
import { createMFLumpsumOrder, createMFSIP, createMFBatchLumpsumOrder } from '@/api/purchase';
import { useMessage } from "@/context/MessageContext";
import { router } from "expo-router";
import { useGoalsStore } from "@/stores/goalsStore";
import { LinkToGoalModal } from "@/components/goals/link-to-goal-modal";
import { updateGoalOrders, goalKeys } from "@/api/goals";
import { useQueryClient } from '@tanstack/react-query';
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Button, ButtonText } from "@/components/ui/button";
import { TermsDisclosureCard } from "@/components/legal/terms-disclosure-card";

type ConfirmTransactionProps = {
  onConfirm?: () => void;
};



function SIPInfo({ data }: { data: any }) {
  return (
    <VStack space="sm">
      <Text style={styles.itemMeta}>Current NAV • {data.fund.analytics.nav}</Text>
      <Text style={styles.itemMeta}>Orders will be executed {data.selectedSIPScheme.frequencyText} for {data.installments} installments starting from today.</Text>
      <Text style={styles.itemMeta}>Selected bank Account for Mandate • {data.selectedSIPScheme.mandateName} - {data.selectedSIPScheme.bankAccountName} - {data.selectedSIPScheme.bankAccountNumber}</Text>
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showMessage } = useMessage();
  const isFromGoalFlow = useGoalsStore(s => s.isFromGoalFlow);
  const setLinkingOrderId = useGoalsStore(s => s.setLinkingOrderId);
  const clearGoalDraft = useGoalsStore(s => s.clear);
  const preselectedGoalIdForInvestment = useGoalsStore(s => s.preselectedGoalIdForInvestment);
  const setPreselectedGoalIdForInvestment = useGoalsStore(s => s.setPreselectedGoalIdForInvestment);
  const queryClient = useQueryClient();

  const linkOrderToPreselectedGoal = async (orderId: string) => {
    if (!preselectedGoalIdForInvestment || !orderId) return false;
    try {
      await updateGoalOrders(preselectedGoalIdForInvestment, { linkOrderIds: [orderId], unlinkOrderIds: [] });
      queryClient.invalidateQueries({ queryKey: goalKeys.all });
    } catch (err: any) {
      showMessage({ message: err?.message || 'Order created but failed to link to goal', type: 'error' });
    }
    setPreselectedGoalIdForInvestment(null);
    return true;
  };

  const preLinkedGoal = orders?.[0]?.linkedGoal ?? null;
  const [selectedGoal, setSelectedGoal] = useState<any>(preLinkedGoal);
  const [showLinkModal, setShowLinkModal] = useState(false);

  const handleLinkSuccess = async (orderId: string) => {
    if (selectedGoal?.goalId && orderId) {
      try {
        await updateGoalOrders(selectedGoal.goalId, {
          linkOrderIds: [orderId],
          unlinkOrderIds: []
        });
        showMessage({ message: `Investment linked to ${selectedGoal.goalName}!`, type: 'success' });
      } catch (err) {
        console.error("Failed to link order to goal:", err);
      }
    }
  };

  // Mutation for creating MF Lumpsum Order
  const lumpsumMutation = useMutation({
    mutationFn: createMFLumpsumOrder,
    onSuccess: (data: any) => {
      setShowSuccess(true);
      setLoading(false);
      handleLinkSuccess(data.orderId);
      handleNavigatePayment({ orderId: data.orderId, transactionId: data.transactionId, investmentType: ORDER_TYPE.LUMPSUM });
      onConfirm && onConfirm();
    },
    onError: (error: any) => {
      setLoading(false);
      showMessage({ message: "Order failed", type: "error" });
      if (isFromGoalFlow) clearGoalDraft();
    },
  });

  // Mutation for creating MF Batch Lumpsum Order
  const lumpsumBatchMutation = useMutation({
    mutationFn: createMFBatchLumpsumOrder,
    onSuccess: (data: any) => {
      setShowSuccess(true);
      setLoading(false);
      handleLinkSuccess(data.uniqueBundleOrderId);
      handleNavigatePayment({ orderId: data.uniqueBundleOrderId, bundleId: data.bundleId, investmentType: ORDER_TYPE.PREMADE });
      onConfirm && onConfirm();
    },
    onError: (error: any) => {
      setLoading(false);
      showMessage({ message: "Order failed", type: "error" });
      if (isFromGoalFlow) clearGoalDraft();
    },
  });

  // Mutation for creating MF SIP Order
  const sipMutation = useMutation({
    mutationFn: createMFSIP,
    onSuccess: async (data: any) => {
      setShowSuccess(true);
      setLoading(false);
      if (preselectedGoalIdForInvestment) {
        await linkOrderToPreselectedGoal(data.orderId);
        showMessage({ message: "SIP created and linked to goal!", type: "success" });
        handleNavigateHome();
        router.push("/(tabs)/(goals)");
      } else if (isFromGoalFlow) {
        setLinkingOrderId(data.orderId);
        showMessage({ message: "SIP Created! Returning to Goal...", type: "success" });
        handleNavigateHome()
        router.push("/(goals)/add-member-goals");
      } else {
        handleLinkSuccess(data.orderId);
        router.dismissAll();
        router.push({
          pathname: "/(payments)/payment-success",
          params: { orderId: data.orderId, investmentType: ORDER_TYPE.SIP },
        });
      }
      onConfirm && onConfirm();
    },
    onError: (error: any) => {
      setLoading(false);
      showMessage({ message: "SIP Order failed", type: "error" });
      if (isFromGoalFlow) {
        clearGoalDraft();
        handleNavigateHome()
      } else {
        handleNavigateHome()
      }
    },
  });

  const handleConfirmOrder = () => {
    setLoading(true);
    setError(null);
    // Handle both LUMPSUM and SIP orders
    const lumpsumOrder = tx.items.find((it: any) => it.investmentType === ORDER_TYPE.LUMPSUM);
    const sipOrder = tx.items.find((it: any) => it.investmentType === ORDER_TYPE.SIP);
    const premadeOrder = tx.items.find((it: any) => it.investmentType === ORDER_TYPE.PREMADE);

    console.log("Processing order with details:", { premadeOrder });

    if (lumpsumOrder) {
      lumpsumMutation.mutate({
        investorId: currentMember?.id,
        isin: lumpsumOrder.fund.isin,
        amount: lumpsumOrder.amount,
      });
    } else if (sipOrder) {
      sipMutation.mutate({
        investorId: currentMember?.id,
        isin: sipOrder.fund.isin,
        amount: sipOrder.amount,
        mandateId: sipOrder?.selectedSIPScheme?.mandateId,
        frequency: sipOrder?.selectedSIPScheme?.frequency,
        startDate: new Date(), // Assuming start date is today, format as YYYY-MM-DD
        totalInstallments: sipOrder?.selectedSIPScheme?.numberOfInstallments,
      });
    } else if (premadeOrder) {
      lumpsumBatchMutation.mutate({
        investorId: currentMember?.id,
        totalAmount: premadeOrder?.amount,
        bundleId: premadeOrder?.premadeId
      })
    } else {
      setLoading(false);
      setShowSuccess(true);
      onConfirm && onConfirm();
    }
  }

  const handleNavigateHome = () => {
    router.dismissAll();
  }

  const handleNavigatePayment = (data: { orderId: string, transactionId?: string, bundleId?: string, investmentType: string }) => {
    let paramsObj = { orderId: data.orderId, investmentType: data.investmentType } as any
    if (data?.transactionId) paramsObj.transactionId = data.transactionId
    if (data?.bundleId) paramsObj.bundleId = data.bundleId
    router.push({ pathname: "/(payments)/confirm-payment", params: paramsObj })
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

      {!isFromGoalFlow && (
        <Surface style={styles.linkSurface}>
          <HStack className="justify-between items-center">
            <VStack space="xs" className="flex-1">
              <Text style={styles.linkTitle}>
                {selectedGoal ? "Linked to Goal" : "Link to a Goal?"}
              </Text>
              <Text style={styles.linkSub}>
                {selectedGoal
                  ? `${selectedGoal.goalName}`
                  : "Track progress by adding this to a goal."}
              </Text>
            </VStack>
            <Button
              variant="outline"
              size="sm"
              onPress={() => setShowLinkModal(true)}
              style={{ borderColor: FINHITE_LIGHT.line }}
            >
              <HStack space="xs" className="items-center">
                <MaterialCommunityIcons
                  name={selectedGoal ? "pencil" : "link-variant"}
                  size={16}
                  color={FINHITE_LIGHT.primary}
                />
                <ButtonText style={{ color: FINHITE_LIGHT.primary, fontWeight: '700' }}>
                  {selectedGoal ? "Change" : "Add to Goal"}
                </ButtonText>
              </HStack>
            </Button>
          </HStack>
        </Surface>
      )}

      <TermsDisclosureCard />

      <SwipeToConfirm loading={loading} confirmed={loading ? loading : showSuccess} onConfirm={handleConfirmOrder} />

      <LinkToGoalModal
        isOpen={showLinkModal}
        onClose={() => setShowLinkModal(false)}
        onSelect={(goal) => setSelectedGoal(goal)}
        selectedGoalId={selectedGoal?.goalId}
      />

      <SuccessModal loading={loading} visible={showSuccess} durationSeconds={2} message="Transaction confirmed" onDismiss={() => setShowSuccess(false)} />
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
    color: FINHITE_LIGHT.muted,
    marginTop: 4,
  },
  itemAmount: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: "right"
  },
  divider: {
    height: 1,
    backgroundColor: FINHITE_LIGHT.line,
    marginVertical: 10,
    borderRadius: 1,
  },
  summaryLabel: {
    fontSize: 14,
    color: FINHITE_LIGHT.ink2,
  },
  summaryValue: {
    fontSize: 14,
    color: FINHITE_LIGHT.ink2,
  },
  note: {
    fontSize: 12,
    color: FINHITE_LIGHT.muted,
    marginTop: 8,
  },
  linkSurface: {
    padding: 16,
    borderWidth: 1,
    borderColor: FINHITE_LIGHT.line,
    backgroundColor: FINHITE_LIGHT.primarySoft,
    borderRadius: 16,
  },
  linkTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: FINHITE_LIGHT.ink,
  },
  linkSub: {
    fontSize: 13,
    color: FINHITE_LIGHT.ink2,
  }
});