import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import { NoData } from '@/components/ui/no-data';
import { ProgressBar } from '@/components/ui/progress-bar';
import { useTimeline, useGoalTimeline, useFamilyTimeline } from '@/hooks/useMemories';
import { useMembersStore } from '@/stores/membersStore';
import { getR2PublicUrl } from '@/utils/upload';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { ACCENT_COLORS } from '@/constants/theme';
import { TIMELINE_ENTRY_TYPE, MEMORY_FILTER, type MemoryFilter } from '@/enums/memory';
import { TIMELINE_DOT_COLOR } from '@/constants/memory';
import {
  groupByMonth,
  filterTimeline,
  formatShortDate,
  formatFullDate,
  formatSpent,
  type MonthGroup,
} from '@/utils/memory';
import type {
  TimelineEntry,
  MemoryEntry,
  AutoMilestoneEntry,
  EventEntry,
  MemberJoinedEntry,
  GoalWonEntry,
} from '@/api/memories';
import { MemoryCreatorBadge } from './memory-creator-badge';
import { GoalLinkedChip } from './goal-linked-chip';
import { MemberJoinedCard } from './member-joined-card';
import { GoalWonCard } from './goal-won-card';

const SPINE_LEFT = 11;
const DOT_SIZE = 14;
const GUTTER_WIDTH = 32;

type Variant = 'spine' | 'flat';

// ---------- Card variants ----------

const MemoryPhotoCard: React.FC<{ entry: MemoryEntry }> = ({ entry }) => {
  const attachment = entry.attachments?.[0];
  const uri = attachment?.storageKey ? getR2PublicUrl(attachment.storageKey) : null;

  return (
    <View style={styles.card}>
      {uri ? (
        <View style={styles.imageWrap}>
          <Image source={{ uri }} style={styles.image} contentFit="cover" />
          <View style={styles.datePill}>
            <Text style={styles.datePillText}>{formatShortDate(entry.date)}</Text>
          </View>
        </View>
      ) : null}
      <VStack style={styles.cardBody} space="xs">
        <Text style={styles.cardTitle}>{entry.title}</Text>
        {entry.description ? (
          <Text style={styles.cardDesc}>{entry.description}</Text>
        ) : null}
        {(entry.goal || entry.spentAmount != null) ? (
          <HStack style={styles.chipRow} space="sm">
            {entry.goal ? <GoalLinkedChip goalName={entry.goal.goalName} variant="via" /> : null}
            {entry.spentAmount != null ? (
              <View style={styles.spentChip}>
                <Text style={styles.spentChipText}>{formatSpent(entry.spentAmount)}</Text>
              </View>
            ) : null}
          </HStack>
        ) : null}
        {entry.investor ? (
          <View style={{ marginTop: 6 }}>
            <MemoryCreatorBadge investor={entry.investor} />
          </View>
        ) : null}
      </VStack>
    </View>
  );
};

const MemoryTextCard: React.FC<{ entry: MemoryEntry }> = ({ entry }) => (
  <View style={[styles.card, styles.cardPadded]}>
    <Text style={styles.cardTitle}>{entry.title}</Text>
    {entry.description ? (
      <Text style={[styles.cardDesc, { marginTop: 4 }]}>{entry.description}</Text>
    ) : null}
    {entry.investor ? (
      <View style={{ marginTop: 8 }}>
        <MemoryCreatorBadge investor={entry.investor} />
      </View>
    ) : null}
    <Text style={styles.footerDate}>{formatFullDate(entry.date)}</Text>
  </View>
);

const AutoMilestoneCard: React.FC<{ entry: AutoMilestoneEntry }> = ({ entry }) => (
  <View style={[styles.card, styles.cardPadded]}>
    <HStack space="md" style={{ alignItems: 'center' }}>
      <View style={styles.tile}>
        <Ionicons name="trophy-outline" size={20} color="#d97706" />
      </View>
      <VStack style={{ flex: 1 }} space="xs">
        <Text style={styles.cardTitle}>{entry.title}</Text>
        <Text style={styles.subMuted}>Auto-milestone · {formatFullDate(entry.date)}</Text>
      </VStack>
    </HStack>
    <View style={{ marginTop: 10 }}>
      <ProgressBar
        percent={entry.progressPercent}
        width="fluid"
        height={6}
        backgroundColor="#fef3c7"
        fillColor="#f59e0b"
      />
    </View>
    {entry.investor ? (
      <View style={{ marginTop: 10 }}>
        <MemoryCreatorBadge investor={entry.investor} />
      </View>
    ) : null}
  </View>
);

const EventCard: React.FC<{ entry: EventEntry }> = ({ entry }) => (
  <View style={[styles.card, styles.cardPadded]}>
    <Text style={styles.cardTitle}>{entry.title}</Text>
    {entry.description ? (
      <Text style={[styles.cardDesc, { marginTop: 4 }]}>{entry.description}</Text>
    ) : null}
    <Text style={styles.footerDate}>{formatFullDate(entry.date)}</Text>
  </View>
);

const renderCard = (entry: TimelineEntry) => {
  switch (entry.type) {
    case TIMELINE_ENTRY_TYPE.MEMORY: {
      const hasImage = !!entry.attachments?.[0]?.storageKey;
      return hasImage ? <MemoryPhotoCard entry={entry} /> : <MemoryTextCard entry={entry} />;
    }
    case TIMELINE_ENTRY_TYPE.AUTO_MILESTONE:
      return <AutoMilestoneCard entry={entry} />;
    case TIMELINE_ENTRY_TYPE.EVENT:
      return <EventCard entry={entry} />;
    case TIMELINE_ENTRY_TYPE.MEMBER_JOINED:
      return <MemberJoinedCard entry={entry as MemberJoinedEntry} />;
    case TIMELINE_ENTRY_TYPE.GOAL_WON:
      return <GoalWonCard entry={entry as GoalWonEntry} />;
    default:
      return null;
  }
};

// ---------- Row / group / list ----------

const TimelineRow: React.FC<{ entry: TimelineEntry; variant: Variant }> = ({ entry, variant }) => {
  if (variant === 'flat') {
    return <View style={styles.flatRow}>{renderCard(entry)}</View>;
  }
  const dotColor = TIMELINE_DOT_COLOR[entry.type];
  return (
    <View style={styles.row}>
      <View style={styles.gutter}>
        <View style={[styles.dot, { backgroundColor: '#fff', borderColor: dotColor }]}>
          <View style={[styles.dotInner, { backgroundColor: dotColor }]} />
        </View>
      </View>
      <View style={styles.cardWrap}>{renderCard(entry)}</View>
    </View>
  );
};

const MonthSection: React.FC<{ group: MonthGroup; variant: Variant }> = ({ group, variant }) => (
  <View>
    <View style={styles.monthRow}>
      <Text style={styles.monthLabel}>{group.label}</Text>
      <View style={styles.monthRule} />
    </View>
    {group.entries.map((entry) => (
      <TimelineRow key={entry.id} entry={entry} variant={variant} />
    ))}
  </View>
);

interface MemoryTimelineProps {
  // Data source: exactly one of these should apply.
  investorId?: string;
  goalId?: string;
  familyScope?: boolean;
  filter?: MemoryFilter;
  variant?: Variant;
  // When set, cap the number of entries shown (used by the family preview on the tab home).
  limit?: number;
  onEndReachedRef?: React.MutableRefObject<(() => void) | null>;
}

export function MemoryTimeline({
  investorId,
  goalId,
  familyScope = false,
  filter = MEMORY_FILTER.ALL,
  variant = 'spine',
  limit,
  onEndReachedRef,
}: MemoryTimelineProps) {
  const currentMember = useMembersStore(s => s.currentMember);
  const resolvedId = investorId || currentMember?.id || '';

  const generalTimeline = useTimeline(familyScope || goalId ? '' : resolvedId);
  const goalTimeline = useGoalTimeline(goalId || '');
  const familyTimeline = useFamilyTimeline();

  const activeQuery = goalId ? goalTimeline : familyScope ? familyTimeline : generalTimeline;
  const { data: timelineResp, isLoading } = activeQuery;
  const timeline: TimelineEntry[] = timelineResp?.data || [];

  const filtered = useMemo(() => {
    const f = filterTimeline(timeline, filter);
    return typeof limit === 'number' ? f.slice(0, limit) : f;
  }, [timeline, filter, limit]);
  const { visible, hasMore, loadMore } = usePaginatedList(filtered);

  React.useEffect(() => {
    if (!onEndReachedRef) return;
    onEndReachedRef.current = loadMore;
    return () => {
      onEndReachedRef.current = null;
    };
  }, [onEndReachedRef, loadMore]);

  const groups = useMemo(() => groupByMonth(visible), [visible]);

  if (isLoading) {
    return (
      <VStack style={styles.container}>
        <ListSkeleton />
      </VStack>
    );
  }

  if (visible.length === 0) {
    return (
      <VStack style={styles.container}>
        <NoData message="No memories or milestones yet" />
      </VStack>
    );
  }

  if (variant === 'flat') {
    return (
      <View style={styles.container}>
        {groups.map((group) => (
          <MonthSection key={group.key} group={group} variant="flat" />
        ))}
        {hasMore ? (
          <ActivityIndicator color={ACCENT_COLORS.finhite_blue} style={{ paddingVertical: 12 }} />
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.spineWrap}>
        <View style={styles.spine} pointerEvents="none" />
        {groups.map((group) => (
          <MonthSection key={group.key} group={group} variant="spine" />
        ))}
      </View>
      {hasMore ? (
        <ActivityIndicator color={ACCENT_COLORS.finhite_blue} style={{ paddingVertical: 12 }} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  spineWrap: {
    position: 'relative',
    paddingBottom: 8,
  },
  spine: {
    position: 'absolute',
    left: SPINE_LEFT,
    top: 10,
    bottom: 10,
    width: 2,
    backgroundColor: '#7dd3fc',
    opacity: 0.5,
    borderRadius: 1,
  },

  // Month header row
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  monthLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748b',
    letterSpacing: 1.2,
    marginRight: 10,
  },
  monthRule: {
    flex: 1,
    height: 1,
    backgroundColor: '#e2e8f0',
  },

  // Entry row (spine)
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  gutter: {
    width: GUTTER_WIDTH,
    alignItems: 'flex-start',
    paddingTop: 18,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPINE_LEFT - DOT_SIZE / 2 + 1,
  },
  dotInner: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  cardWrap: {
    flex: 1,
  },

  // Entry row (flat)
  flatRow: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },

  // Cards (shared)
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  cardPadded: {
    padding: 14,
  },
  cardBody: {
    padding: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  cardDesc: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 18,
  },
  subMuted: {
    fontSize: 12,
    color: '#94a3b8',
  },
  footerDate: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 8,
  },

  // Photo memory
  imageWrap: {
    width: '100%',
    height: 160,
    backgroundColor: '#334155',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  datePill: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 2,
  },
  datePillText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Chips
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    flexWrap: 'wrap',
  },
  spentChip: {
    backgroundColor: '#f1f5f9',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  spentChipText: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '600',
  },

  // Auto-milestone tile
  tile: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#fef3c7',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
