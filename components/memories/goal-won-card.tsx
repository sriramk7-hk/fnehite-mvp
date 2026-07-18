import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { GoalLinkedChip } from './goal-linked-chip';
import { MemoryCreatorBadge } from './memory-creator-badge';
import { formatFullDate } from '@/utils/memory';
import type { GoalWonEntry } from '@/api/memories';

interface Props {
  entry: GoalWonEntry;
}

export const GoalWonCard: React.FC<Props> = ({ entry }) => (
  <View style={styles.card}>
    <HStack space="md" style={{ alignItems: 'center' }}>
      <View style={styles.tile}>
        <Ionicons name="trophy" size={20} color="#be185d" />
      </View>
      <VStack style={{ flex: 1 }} space="xs">
        <Text style={styles.title}>{entry.title}</Text>
        <Text style={styles.meta}>Goal win · {formatFullDate(entry.date)}</Text>
      </VStack>
    </HStack>
    <HStack space="sm" style={styles.chipRow}>
      <GoalLinkedChip goalName={entry.goal.goalName} variant="via" />
    </HStack>
    {entry.investor ? (
      <View style={styles.badgeRow}>
        <MemoryCreatorBadge investor={entry.investor} />
      </View>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fdf2f8',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#fbcfe8',
  },
  tile: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#fce7f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  meta: { fontSize: 12, color: '#9d174d' },
  chipRow: { marginTop: 10, flexWrap: 'wrap' },
  badgeRow: { marginTop: 10 },
});
