import {
cancelSIP, fundKeys, updateSIPOrderConsent, type CancelSIPPayload, } from '@/api/fund';
import { ConsentOtpDrawer } from '@/components/otp/consent-otp-drawer';
import type { SIPOrder } from '@/components/sip/sip-card';
import { SIPDetails } from '@/components/sip/sip-details';
import {
Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicator, ActionsheetDragIndicatorWrapper, } from '@/components/ui/actionsheet';
import { HStack } from '@/components/ui/hstack';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import constants from '@/constants/constants';
import { SIP_STATUS_BADGE, SIP_STATUS_LABELS } from '@/constants/member-portfolio';
import { useMessage } from '@/context/MessageContext';
import { SIP_PLAN_STATUS } from '@/enums/funds';
import { useMembersStore } from '@/stores/membersStore';
import { formatWithCommas } from '@/utils/util';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';

type SIPTabKey = 'all' | 'active' | 'created' | 'paused';

type Props = {
  sipOrder: SIPOrder;
  onPress?: (sip: SIPOrder) => void;
};

const monthShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatDayMonth = (date?: string) => {
  if (!date) return '';
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getDate()} ${monthShort[d.getMonth()]}`;
};

export const matchesSIPTab = (status: string | undefined, tab: SIPTabKey): boolean => {
  const s = status || '';
  if (tab === 'all') {
    return (
      s !== SIP_PLAN_STATUS.CANCELLED &&
      s !== SIP_PLAN_STATUS.COMPLETED &&
      s !== SIP_PLAN_STATUS.FAILED
    );
  }
  if (tab === 'active') {
    return (
      s === SIP_PLAN_STATUS.ACTIVE ||
      s === SIP_PLAN_STATUS.CONFIRMED ||
      s === SIP_PLAN_STATUS.SUBMITTED
    );
  }
  if (tab === 'created') return ['created', 'review_completed'].includes(s);
  if (tab === 'paused') return s === 'paused';
  return true;
};

export default function SIPListCard({ sipOrder, onPress }: Props) {
  const router = useRouter();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [consentDrawerOpen, setConsentDrawerOpen] = useState(false);
  const currentMember = useMembersStore((s) => s.currentMember);
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();

  const openDrawer = () => {
    setDrawerVisible(true);
    onPress?.(sipOrder);
  };

  const closeDrawer = () => setDrawerVisible(false);

  const consentMutation = useMutation({
    mutationKey: fundKeys.sipUpdateConsent,
    mutationFn: updateSIPOrderConsent,
    onSuccess: () => {
      showMessage({ type: 'info', message: 'Successfully updated consent' });
      closeDrawer();
    },
    onError: (data: any) => {
      showMessage({ type: 'error', message: data?.name || 'Failed to update consent' });
      closeDrawer();
    },
  });

  const cancelMutation = useMutation({
    mutationKey: fundKeys.sipCancel,
    mutationFn: cancelSIP,
    onSuccess: () => {
      showMessage({ type: 'success', message: 'SIP cancelled successfully' });
      queryClient.invalidateQueries({ queryKey: fundKeys.sipLists });
      closeDrawer();
    },
    onError: (err: any) => {
      showMessage({ type: 'error', message: err?.message || 'Failed to cancel SIP' });
    },
  });

  const handleConsent = () => {
    if (!currentMember?.id || !sipOrder?.id) return;
    closeDrawer();
    router.push({ pathname: '/(payments)/confirm-payment', params: { orderId: (sipOrder as any).uniqueBundleOrderId || sipOrder.id, investmentType: 'SIP' } });
  };
  const handleConsentVerified = (consentId: string) => {
    setConsentDrawerOpen(false);
    consentMutation.mutate({ orderId: sipOrder.id, consentId });
  };
  const handleCancel = (payload: CancelSIPPayload) =>
    cancelMutation.mutate({ orderId: sipOrder.id, ...payload });

  const primaryFund: any = sipOrder.funds?.[0] || {};
  const primaryName: string = primaryFund.name || 'SIP';

  const monthly = (sipOrder.funds || []).reduce((sum: number, f: any) => sum + (f?.amount || 0), 0);
  const invested = monthly * (sipOrder.completedInstallments || 0);

  const badgeStyle = SIP_STATUS_BADGE[sipOrder.status] || { bg: '#F1F5F9', fg: '#475569' };
  const badgeLabel = SIP_STATUS_LABELS[sipOrder.status] || sipOrder.statusText || sipOrder.status;

  const isActive = sipOrder.status === SIP_PLAN_STATUS.ACTIVE;
  const needsSetup = sipOrder.status === SIP_PLAN_STATUS.CREATED && !sipOrder.isReviewCompleted;

  const category: string | undefined = primaryFund.category;
  const risk: string | undefined = primaryFund.risk || primaryFund.riskLevel;
  const autopayMethod: string | undefined = (sipOrder as any).autopayMethod;

  return (
    <>
      <TouchableOpacity onPress={openDrawer} activeOpacity={0.85}>
        <VStack style={styles.card} space="md">
          <HStack space="md" className="items-start">
            <InitialAvatar name={primaryName} size={42} />
            <VStack style={{ flex: 1 }} space="xs">
              <HStack className="items-start justify-between" space="sm">
                <Text style={styles.title} numberOfLines={2}>
                  {primaryName}
                </Text>
                <View style={[styles.badge, { backgroundColor: badgeStyle.bg }]}>
                  <Text style={[styles.badgeText, { color: badgeStyle.fg }]}>{badgeLabel}</Text>
                </View>
              </HStack>

              {(category || risk) && (
                <HStack space="xs">
                  {category ? (
                    <View style={[styles.pill, styles.categoryPill]}>
                      <Text style={styles.categoryPillText}>{String(category).toUpperCase()}</Text>
                    </View>
                  ) : null}
                  {risk ? (
                    <View style={[styles.pill, styles.riskPill]}>
                      <Text style={styles.riskPillText}>{String(risk).toUpperCase()}</Text>
                    </View>
                  ) : null}
                </HStack>
              )}
            </VStack>
          </HStack>

          <HStack space="lg">
            <VStack style={{ flex: 1 }}>
              <Text style={styles.statLabel}>Monthly</Text>
              <Text style={styles.statValue}>
                {constants.CURRENCY_SYMBOL}
                {formatWithCommas(monthly)}
              </Text>
            </VStack>
            <VStack style={{ flex: 1 }}>
              <Text style={styles.statLabel}>Invested</Text>
              <Text style={styles.statValue}>
                {constants.CURRENCY_SYMBOL}
                {formatWithCommas(invested)}
              </Text>
            </VStack>
          </HStack>
        </VStack>

        {isActive && sipOrder.nextInstallmentDate ? (
          <View style={styles.footerActive}>
            <Text style={styles.footerActiveText}>
              Next debit {formatDayMonth(sipOrder.nextInstallmentDate)}
              {autopayMethod ? ` · Auto-pay via ${autopayMethod}` : ' · Auto-pay'}
            </Text>
            <Pressable onPress={openDrawer}>
              <Text style={styles.footerActiveAction}>Manage ›</Text>
            </Pressable>
          </View>
        ) : null}

        {needsSetup ? (
          <View style={styles.footerSetup}>
            <Text style={styles.footerSetupText}>Autopay setup pending — complete to activate</Text>
            <Pressable onPress={openDrawer} style={styles.setupBtn}>
              <Text style={styles.setupBtnText}>Set up ›</Text>
            </Pressable>
          </View>
        ) : null}
      </TouchableOpacity>

      <Actionsheet isOpen={drawerVisible} onClose={closeDrawer}>
        <ActionsheetBackdrop />
        <ActionsheetContent>
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          <SIPDetails
            sipOrder={sipOrder}
            onClose={closeDrawer}
            onOrderComplete={handleConsent}
            onCancelSIP={handleCancel}
            cancelling={cancelMutation.isPending}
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
    backgroundColor: '#fff',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  title: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryPill: {
    backgroundColor: '#DBEAFE',
  },
  categoryPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1D4ED8',
    letterSpacing: 0.5,
  },
  riskPill: {
    backgroundColor: '#FEE2E2',
  },
  riskPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#B91C1C',
    letterSpacing: 0.5,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  footerActive: {
    marginTop: -6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#E0F2FE',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerActiveText: {
    color: '#075985',
    fontSize: 12,
    flex: 1,
  },
  footerActiveAction: {
    color: '#075985',
    fontSize: 12,
    fontWeight: '600',
  },
  footerSetup: {
    marginTop: -6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FEF3C7',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerSetupText: {
    color: '#92400E',
    fontSize: 12,
    flex: 1,
    marginRight: 8,
  },
  setupBtn: {
    backgroundColor: '#0891B2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  setupBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
