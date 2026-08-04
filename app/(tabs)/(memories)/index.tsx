import React, { useRef } from 'react';
import { View, RefreshControl, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { NoData } from '@/components/ui/no-data';
import { SectionHeader } from '@/components/ui/section-header';
import { MemoryTimeline } from '@/components/memories/memory-timeline';
import { useMembersStore } from '@/stores';
import { useTimeline } from '@/hooks/useMemories';
import { TIMELINE_ENTRY_TYPE } from '@/enums/memory';

export default function MemoriesTab() {
  const router = useRouter();
  const currentMember = useMembersStore((s) => s.currentMember);
  const loadMoreRef = useRef<(() => void) | null>(null);
  const { data, refetch } = useTimeline(currentMember?.id || '');
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  const memoryCount = (data?.data ?? []).filter(
    (e: any) => e.type === TIMELINE_ENTRY_TYPE.MEMORY,
  ).length;

  if (!currentMember) {
    return (
      <ScreenLayout navbarPage className="pb-24">
        <View className="mt-8">
          <NoData message="Select a member from Home to see their memories." />
        </View>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      navbarPage
      className="pb-24"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      onEndReached={() => loadMoreRef.current?.()}
    >
      <VStack space="lg">
        <SectionHeader
          title={`${currentMember.name}'s Journey`}
          actionLabel="Add"
          onAction={() => router.push('/(memories)/add-memory')}
        />
        <Text className="text-typography-500 -mt-2">
          {memoryCount} {memoryCount === 1 ? 'moment' : 'moments'} captured
        </Text>
        <MemoryTimeline investorId={currentMember.id} onEndReachedRef={loadMoreRef} />

        <Pressable style={styles.addBtn} onPress={() => router.push('/(memories)/add-memory')}>
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={styles.addBtnText}>Capture a milestone</Text>
        </Pressable>
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    marginHorizontal: 16,
    borderRadius: 999,
    backgroundColor: '#0f172a',
  },
  addBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
