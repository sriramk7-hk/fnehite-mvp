import { useMemo } from 'react';
import { ActivityIndicator, ImageBackground, StyleSheet, View } from 'react-native';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { GRADIENT_BACKGROUND_2 } from '@/constants/images';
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
import { ACCENT_COLORS } from '@/constants/theme';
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
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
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
                    dotColor="#3B82F6"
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
                    dotColor={ACCENT_COLORS.finhite_red}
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
                    dotColor="#F59E0B"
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
                  color={ACCENT_COLORS.finhite_blue}
                  style={{ paddingVertical: 12 }}
                />
              ) : null}
            </VStack>
          )}
        </VStack>
      </ScreenLayout>
    </ImageBackground>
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
    color: '#0f172a',
  },
  sectionMeta: {
    fontSize: 12,
    color: '#64748B',
  },
});
