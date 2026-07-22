import { useMemo, useState } from 'react';
import { ActivityIndicator, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { GRADIENT_BACKGROUND_2 } from '@/constants/images';
import { ThemedText } from '@/components/themed-text';
import { NoData } from '@/components/ui/no-data';
import SIPListCard, { matchesSIPTab } from '@/components/sip/sip-list-card';
import type { SIPOrder } from '@/components/sip/sip-card';
import { useSIPOrdersStore } from '@/stores/funds-store';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { ACCENT_COLORS } from '@/constants/theme';

type SIPTabKey = 'all' | 'active' | 'created' | 'paused';

const TABS: { key: SIPTabKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'created', label: 'Created' },
  { key: 'paused', label: 'Paused' },
];

export default function SipLists() {
  const sipLists = useSIPOrdersStore((state: any) => state.currentOrders) as SIPOrder[] | null;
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
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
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
                    isActive ? { backgroundColor: ACCENT_COLORS.finhite_blue } : undefined,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabLabel,
                      isActive ? { color: '#fff' } : { color: '#0f172a' },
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

const styles = StyleSheet.create({
  newSipBtn: {
    backgroundColor: ACCENT_COLORS.finhite_blue,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  newSipBtnText: {
    color: '#fff',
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
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
});
