import { useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { fundKeys, getPendngOrdersForInvestor } from '@/api/fund';
import { useMembersStore } from '@/stores/membersStore';
import { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { NoData } from '@/components/ui/no-data';
import type { PendingOrder } from '@/components/order/order-card';
import {
  PendingActionCard,
  PendingConsentCard,
  PendingProcessingCard,
} from '@/components/order/pending-order-list-card';
import { usePendingOrdersStore } from '@/stores/funds-store';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { FINHITE_LIGHT } from '@/constants/theme';
import constants from '@/constants/constants';
import { formatWithCommas } from '@/utils/util';

const isNeedsConsent = (o: PendingOrder) =>
  o.isConsentUpdated === false
  && !o.isFailed
  && !o.isPaymentFailed
  && !o.isPaymentPending
  && !o.isPaymentCompleted;

const isNeedsAction = (o: PendingOrder) =>
  !isNeedsConsent(o)
  && Boolean(o.isPaymentFailed || o.isFailed || (o.isPaymentPending && !o.isPaymentCompleted));

const sectionTotal = (orders: PendingOrder[]) =>
  orders.reduce((sum, o) => sum + (o.amount || 0), 0);

export default function OrdersList() {
  const memberId = useMembersStore(state => state.currentMember?.id);
  const setOrders = usePendingOrdersStore((state: any) => state.setCurrentOrders);
  const queryClient = useQueryClient();
  useFocusEffect(useCallback(() => {
    let active = true;
    if (memberId) {
      queryClient.fetchQuery({
        queryKey: [...fundKeys.pendingOrders, memberId],
        queryFn: () => getPendngOrdersForInvestor(memberId),
        staleTime: 0,
      }).then(data => { if (active) setOrders(data.orders || []); }).catch(console.error);
    }
    return () => { active = false; };
  }, [memberId, queryClient, setOrders]));
  const orders = usePendingOrdersStore((state: any) => state.currentOrders) as PendingOrder[] | null;

  const { needsConsent, needsAction, processing } = useMemo(() => {
    const list = orders || [];
    const nc: PendingOrder[] = [];
    const na: PendingOrder[] = [];
    const pr: PendingOrder[] = [];
    for (const o of list) {
      if (isNeedsConsent(o)) nc.push(o);
      else if (isNeedsAction(o)) na.push(o);
      else pr.push(o);
    }
    return { needsConsent: nc, needsAction: na, processing: pr };
  }, [orders]);

  const merged = useMemo(
    () => [...needsConsent, ...needsAction, ...processing],
    [needsConsent, needsAction, processing],
  );
  const { visible, hasMore, loadMore } = usePaginatedList(merged);

  const visibleNeedsConsent = visible.filter(isNeedsConsent);
  const visibleNeedsAction = visible.filter(isNeedsAction);
  const visibleProcessing = visible.filter((o) => !isNeedsConsent(o) && !isNeedsAction(o));

  return (
    <ScreenLayout className="flex-1" onEndReached={loadMore}>
      <VStack space="lg">
        <ThemedText type="title" themed>
          Pending Orders
        </ThemedText>

        {merged.length === 0 ? (
          <NoData message="No pending orders." />
        ) : (
          <VStack space="lg">
            {visibleNeedsConsent.length > 0 && (
              <VStack space="sm">
                <SectionHeader
                  dotColor={FINHITE_LIGHT.primary}
                  label="Needs your OTP"
                  count={needsConsent.length}
                  total={sectionTotal(needsConsent)}
                />
                <VStack space="md">
                  {visibleNeedsConsent.map((order) => (
                    <PendingConsentCard key={order.id} order={order} />
                  ))}
                </VStack>
              </VStack>
            )}

            {visibleNeedsAction.length > 0 && (
              <VStack space="sm">
                <SectionHeader
                  dotColor={FINHITE_LIGHT.danger}
                  label="Needs your action"
                  count={needsAction.length}
                  total={sectionTotal(needsAction)}
                />
                <VStack space="md">
                  {visibleNeedsAction.map((order) => (
                    <PendingActionCard key={order.id} order={order} />
                  ))}
                </VStack>
              </VStack>
            )}

            {visibleProcessing.length > 0 && (
              <VStack space="sm">
                <SectionHeader
                  dotColor={FINHITE_LIGHT.gold}
                  label="Processing"
                  count={processing.length}
                  suffix="no action needed"
                />
                <VStack space="sm">
                  {visibleProcessing.map((order) => (
                    <PendingProcessingCard key={order.id} order={order} />
                  ))}
                </VStack>
              </VStack>
            )}

            {hasMore ? (
              <ActivityIndicator
                color={FINHITE_LIGHT.primary}
                style={{ paddingVertical: 12 }}
              />
            ) : null}
          </VStack>
        )}
      </VStack>
    </ScreenLayout>
  );
}

type SectionHeaderProps = {
  dotColor: string;
  label: string;
  count: number;
  total?: number;
  suffix?: string;
};

function SectionHeader({ dotColor, label, count, total, suffix }: SectionHeaderProps) {
  return (
    <HStack className="items-center" space="sm">
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={styles.sectionLabel}>{label}</Text>
      <Text style={styles.sectionMeta}>
        {count} {count === 1 ? 'order' : 'orders'}
        {typeof total === 'number'
          ? ` · ${constants.CURRENCY_SYMBOL}${formatWithCommas(total)}`
          : suffix
            ? ` · ${suffix}`
            : ''}
      </Text>
    </HStack>
  );
}

const styles = StyleSheet.create({
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: FINHITE_LIGHT.ink,
  },
  sectionMeta: {
    fontSize: 12,
    color: FINHITE_LIGHT.muted,
  },
});
