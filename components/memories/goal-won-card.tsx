import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { GoalLinkedChip } from './goal-linked-chip';
import { MemoryCreatorBadge } from './memory-creator-badge';
import { formatFullDate } from '@/utils/memory';
import { RADIUS, SHADOW_CARD } from '@/constants/theme';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import type { GoalWonEntry } from '@/api/memories';

interface Props {
  entry: GoalWonEntry;
}

export const GoalWonCard: React.FC<Props> = ({ entry }) => {
  const theme = useFinhiteTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.line, borderLeftColor: theme.coral },
      ]}
    >
      <HStack space="md" style={{ alignItems: 'center' }}>
        <View style={[styles.tile, { backgroundColor: theme.coralSoft }]}>
          <Ionicons name="trophy" size={20} color={theme.coral} />
        </View>
        <VStack style={{ flex: 1 }} space="xs">
          <Text style={[styles.title, { color: theme.ink }]}>{entry.title}</Text>
          <Text style={[styles.meta, { color: theme.muted }]}>
            Goal win · {formatFullDate(entry.date)}
          </Text>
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
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.card,
    padding: 14,
    borderWidth: 1,
    borderLeftWidth: 4,
    ...SHADOW_CARD,
  },
  tile: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 14.5, fontWeight: '700' },
  meta: { fontSize: 12 },
  chipRow: { marginTop: 10, flexWrap: 'wrap' },
  badgeRow: { marginTop: 10 },
});
