import React from 'react';
import { Alert, Pressable, StyleSheet, View, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Users } from 'lucide-react-native';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/ui/surface';
import { BackHeader } from '@/components/ui/back-header';
import { deactivateNominee, getNomineesByMember, memberKeys, type Nominee } from '@/api/member';
import { useMessage } from '@/context/MessageContext';
import { THEME_COLORS } from '@/constants/theme';
import { RELATIONSHIP_OPTIONS } from '@/constants/select';

function prettyRelationship(value: string): string {
  const found = RELATIONSHIP_OPTIONS.find((o) => o.value === value);
  return found ? found.name : value;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const chars = (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  return chars.toUpperCase() || '?';
}

export default function NomineesListScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const investorId = id as string;
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();

  const nomineesQuery = useQuery({
    queryKey: memberKeys.nominees(investorId),
    queryFn: () => getNomineesByMember(investorId),
    enabled: !!investorId,
  });

  const activeNominees: Nominee[] = (nomineesQuery.data?.nominees ?? []).filter((n) => n.isActive);
  const canAddMore = activeNominees.length < 3;
  const totalAllocation = activeNominees.reduce((sum, n) => sum + (n.allocationPercentage ?? 0), 0);

  const deactivateMutation = useMutation({
    mutationFn: (nomineeId: string) => deactivateNominee(nomineeId),
    onSuccess: () => {
      showMessage({ message: 'Nominee removed. Rebalance allocation if needed.', type: 'success' });
      queryClient.invalidateQueries({ queryKey: memberKeys.nominees(investorId) });
    },
    onError: (err: any) => {
      showMessage({ message: err.message || 'Failed to remove nominee', type: 'error' });
    },
  });

  const goToAdd = () => router.push(`/(members)/edit/${investorId}/nominees/add`);
  const goToEdit = (nomineeId: string) =>
    router.push(`/(members)/edit/${investorId}/nominees/add?nomineeId=${nomineeId}`);

  const confirmDeactivate = (nomineeId: string, name: string) => {
    Alert.alert(
      'Remove nominee?',
      `Deactivate ${name}? This clears their slot on the folio; you'll need to rebalance remaining allocations to 100%.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => deactivateMutation.mutate(nomineeId) },
      ]
    );
  };

  const AddButton = (
    <Pressable
      onPress={goToAdd}
      disabled={!canAddMore}
      style={[styles.addPill, !canAddMore && styles.addPillDisabled]}
    >
      <HStack space="xs" className="items-center">
        <Plus size={14} color={canAddMore ? '#fff' : '#94a3b8'} />
        <Text style={[styles.addPillText, !canAddMore && styles.addPillTextDisabled]}>Add</Text>
      </HStack>
    </Pressable>
  );

  return (
    <ScreenLayout className="pb-24">
      <VStack space="md">
        <BackHeader title="Nominees" rightSlot={AddButton} />

        <VStack space="xs">
          <Text style={styles.caption}>
            {activeNominees.length} of 3 nominees · Total allocation {totalAllocation}%
          </Text>
          {totalAllocation !== 100 && activeNominees.length > 0 ? (
            <Text style={styles.warning}>
              Allocation across nominees must equal 100%. Edit one to rebalance.
            </Text>
          ) : null}
        </VStack>

        {nomineesQuery.isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator color={THEME_COLORS[500]} />
          </View>
        ) : activeNominees.length === 0 ? (
          <Surface className="rounded-xl overflow-hidden" style={styles.emptyCard}>
            <VStack space="sm" className="items-center">
              <View style={styles.emptyIcon}>
                <Users size={22} color={THEME_COLORS[500]} />
              </View>
              <Text style={styles.emptyTitle}>No nominees yet</Text>
              <Text style={styles.emptySubtitle}>
                Add up to 3 nominees. Their combined allocation must total 100%.
              </Text>
              <Pressable onPress={goToAdd} style={styles.emptyCta}>
                <HStack space="xs" className="items-center">
                  <Plus size={16} color="#fff" />
                  <Text style={styles.emptyCtaText}>Add nominee</Text>
                </HStack>
              </Pressable>
            </VStack>
          </Surface>
        ) : (
          <VStack space="sm">
            {activeNominees.map((n) => (
              <Surface key={n._id} className="rounded-xl overflow-hidden" style={styles.card}>
                <HStack className="items-center" space="md">
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{initials(n.name)}</Text>
                  </View>
                  <VStack className="flex-1">
                    <HStack className="items-center" space="xs">
                      <Text style={styles.name} numberOfLines={1}>
                        {n.name}
                      </Text>
                      <View style={styles.slotBadge}>
                        <Text style={styles.slotBadgeText}>Slot {n.slot ?? '-'}</Text>
                      </View>
                    </HStack>
                    <Text style={styles.meta}>
                      {prettyRelationship(n.relationship)} · {n.allocationPercentage ?? 0}% allocation
                    </Text>
                    {n.isMinor ? <Text style={styles.pillMinor}>Minor · Guardian on file</Text> : null}
                  </VStack>
                  <HStack space="sm">
                    <Pressable onPress={() => goToEdit(n._id)} style={styles.iconBtn} hitSlop={6}>
                      <Pencil size={16} color={THEME_COLORS[500]} />
                    </Pressable>
                    <Pressable
                      onPress={() => confirmDeactivate(n._id, n.name)}
                      style={styles.iconBtn}
                      hitSlop={6}
                    >
                      <Trash2 size={16} color="#ef4444" />
                    </Pressable>
                  </HStack>
                </HStack>
              </Surface>
            ))}
          </VStack>
        )}
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  addPill: {
    backgroundColor: THEME_COLORS[500],
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  addPillDisabled: {
    backgroundColor: '#e2e8f0',
  },
  addPillText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  addPillTextDisabled: {
    color: '#94a3b8',
  },
  caption: {
    fontSize: 12,
    color: '#64748b',
  },
  warning: {
    fontSize: 12,
    color: '#dc2626',
    fontWeight: '600',
  },
  loader: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyCard: {
    padding: 24,
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ecfeff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
  },
  emptyCta: {
    marginTop: 8,
    backgroundColor: THEME_COLORS[500],
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  emptyCtaText: {
    color: '#fff',
    fontWeight: '700',
  },
  card: {
    padding: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ecfeff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: THEME_COLORS[500],
    fontWeight: '800',
    fontSize: 15,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    flexShrink: 1,
  },
  slotBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  slotBadgeText: {
    fontSize: 11,
    color: '#334155',
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  pillMinor: {
    fontSize: 11,
    color: '#a16207',
    marginTop: 2,
    fontWeight: '600',
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
