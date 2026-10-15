import { fundKeys, getSIPsForInvestor } from '@/api/fund';
import type { SIPOrder } from '@/components/sip/sip-card';
import SIPListCard, { matchesSIPTab } from '@/components/sip/sip-list-card';
import { ThemedText } from '@/components/themed-text';
import { HStack } from '@/components/ui/hstack';
import { NoData } from '@/components/ui/no-data';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { FINHITE_LIGHT, WHITE } from '@/constants/theme';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { useMembersStore } from '@/stores/membersStore';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

type SIPTabKey = 'all' | 'active' | 'created' | 'paused';

const TABS: { key: SIPTabKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'created', label: 'Created' },
  { key: 'paused', label: 'Paused' },
];

export default function SipLists() {
  const memberId = useMembersStore(state => state.currentMember?.id);
  const { data, refetch } = useQuery({ queryKey: [...fundKeys.sipLists, memberId], enabled: !!memberId,
    queryFn: () => getSIPsForInvestor(memberId!), refetchInterval: 15000 });
  useFocusEffect(useCallback(() => { if (memberId) void refetch(); }, [memberId, refetch]));
  const sipLists = (data?.sipOrders || []) as SIPOrder[];
  const [active, setActive] = useState<SIPTabKey>('all');
  const router = useRouter();

  const counts = useMemo(() => {
    const list = sipLists || [];
    return {
      all: list.filter((s) => matchesSIPTab(s.status, 'all')).length,
      active: list.filter((s) => matchesSIPTab(s.status, 'active')).length,
      created: list.filter((s) => matchesSIPTab(s.status, 'created')).length,
      paused: list.filter((s) => matchesSIPTab(s.status, 'paused')).length,
    };
  }, [sipLists]);

  const filtered = useMemo(() => {
    const list = sipLists || [];
    return list.filter((s) => matchesSIPTab(s.status, active));
  }, [sipLists, active]);

  const { visible, hasMore, loadMore } = usePaginatedList(filtered);

  const handleNewSIP = () => {
    router.push('/(investment)/select-fund');
  };

  return (
    <ScreenLayout className="flex-1" onEndReached={loadMore}>
      <VStack space="lg">
        <HStack className="items-center justify-between">
          <ThemedText type="title" themed>
            SIPs
          </ThemedText>
          <Pressable onPress={handleNewSIP} style={styles.newSipBtn}>
            <Text style={styles.newSipBtnText}>+ New SIP</Text>
          </Pressable>
        </HStack>

        <HStack style={styles.tabRow} space="sm">
          {TABS.map((t) => {
            const isActive = active === t.key;
            const count = counts[t.key];
            return (
              <Pressable
                key={t.key}
                onPress={() => setActive(t.key)}
                style={[
                  styles.tab,
                  isActive ? { backgroundColor: FINHITE_LIGHT.primary } : undefined,
                ]}
              >
                <Text
                  style={[
                    styles.tabLabel,
                    { color: isActive ? WHITE : FINHITE_LIGHT.ink },
                  ]}
                >
                  {t.label} {count}
                </Text>
              </Pressable>
            );
          })}
        </HStack>

        {visible.length === 0 ? (
          <NoData message="No SIPs yet." />
        ) : (
          <VStack space="md">
            {visible.map((sip, idx) => (
              <SIPListCard key={sip.id || idx} sipOrder={sip} />
            ))}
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

const styles = StyleSheet.create({
  newSipBtn: {
    backgroundColor: FINHITE_LIGHT.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  newSipBtnText: {
    color: WHITE,
    fontWeight: '600',
    fontSize: 13,
  },
  tabRow: {
    paddingVertical: 4,
    flexWrap: 'wrap',
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: FINHITE_LIGHT.surface,
    borderWidth: 1,
    borderColor: FINHITE_LIGHT.line,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
});
