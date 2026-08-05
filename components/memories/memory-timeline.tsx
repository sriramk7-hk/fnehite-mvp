import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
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
import { RADIUS, SHADOW_CARD, type FinhitePalette } from '@/constants/theme';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { TIMELINE_ENTRY_TYPE, MEMORY_FILTER, type MemoryFilter } from '@/enums/memory';
import { getTimelineDotColor } from '@/constants/memory';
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
const DOT_SIZE = 13;
const DOT_BORDER = 3;
const GUTTER_WIDTH = 32;

type Variant = 'spine' | 'flat';

// ---------- Card variants ----------

const MemoryPhotoCard: React.FC<{ entry: MemoryEntry }> = ({ entry }) => {
  const theme = useFinhiteTheme();
  const attachment = entry.attachments?.[0];
  const uri = attachment?.storageKey ? getR2PublicUrl(attachment.storageKey) : null;

  return (
    <View style={[styles.card, cardSurface(theme)]}>
      {uri ? (
        <View style={styles.imageWrap}>
          <Image source={{ uri }} style={styles.image} contentFit="cover" />
          <View style={[styles.typePill, { backgroundColor: 'rgba(255,255,255,0.9)' }]}>
            <Text style={[styles.typePillText, { color: theme.primary }]}>📷 Photo</Text>
          </View>
        </View>
      ) : null}
      <VStack style={styles.cardBody} space="xs">
        <Text style={[styles.cardTitle, { color: theme.ink }]}>{entry.title}</Text>
        <Text style={[styles.hint, { color: theme.muted }]}>
          {formatShortDate(entry.date)}
          {entry.investor ? ` · by ${entry.investor.name}` : ''}
        </Text>
        {entry.description ? (
          <Text style={[styles.cardDesc, { color: theme.muted }]}>{entry.description}</Text>
        ) : null}
        {(entry.goal || entry.spentAmount != null) ? (
          <HStack style={styles.chipRow} space="sm">
            {entry.goal ? <GoalLinkedChip goalName={entry.goal.goalName} variant="via" /> : null}
            {entry.spentAmount != null ? (
              <View style={[styles.spentChip, { backgroundColor: theme.surface2 }]}>
                <Text style={[styles.spentChipText, { color: theme.ink2 }]}>
                  {formatSpent(entry.spentAmount)}
                </Text>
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

const MemoryTextCard: React.FC<{ entry: MemoryEntry }> = ({ entry }) => {
  const theme = useFinhiteTheme();
  return (
    <View style={[styles.card, styles.cardPadded, cardSurface(theme)]}>
      <Text style={[styles.cardTitle, { color: theme.ink }]}>{entry.title}</Text>
      {entry.description ? (
        <Text style={[styles.cardDesc, { color: theme.muted, marginTop: 4 }]}>{entry.description}</Text>
      ) : null}
      {entry.investor ? (
        <View style={{ marginTop: 8 }}>
          <MemoryCreatorBadge investor={entry.investor} />
        </View>
      ) : null}
      <Text style={[styles.footerDate, { color: theme.muted }]}>{formatFullDate(entry.date)}</Text>
    </View>
  );
};

const AutoMilestoneCard: React.FC<{ entry: AutoMilestoneEntry }> = ({ entry }) => {
  const theme = useFinhiteTheme();
  const showProgress = typeof entry.progressPercent === 'number' && entry.progressPercent > 0;
  return (
    <View style={[styles.card, styles.cardPadded, cardSurface(theme), { borderLeftWidth: 4, borderLeftColor: theme.green }]}>
      <View style={[styles.pill, { backgroundColor: theme.greenSoft, alignSelf: 'flex-start' }]}>
        <Text style={[styles.pillText, { color: theme.green }]}>🏁 Financial milestone</Text>
      </View>
      <Text style={[styles.cardTitle, { color: theme.ink, marginTop: 9 }]}>{entry.title}</Text>
      <Text style={[styles.hint, { color: theme.muted, marginTop: 3 }]}>
        {formatFullDate(entry.date)} · automatic milestone
      </Text>
      {showProgress ? (
        <View style={{ marginTop: 10 }}>
          <ProgressBar
            percent={entry.progressPercent}
            width="fluid"
            height={6}
            backgroundColor={theme.goldSoft}
            fillColor={theme.gold}
          />
        </View>
      ) : null}
      {entry.investor ? (
        <View style={{ marginTop: 10 }}>
          <MemoryCreatorBadge investor={entry.investor} />
        </View>
      ) : null}
    </View>
  );
};

const EventCard: React.FC<{ entry: EventEntry }> = ({ entry }) => {
  const theme = useFinhiteTheme();
  return (
    <View style={[styles.card, styles.cardPadded, cardSurface(theme)]}>
      <Text style={[styles.cardTitle, { color: theme.ink }]}>{entry.title}</Text>
      {entry.description ? (
        <Text style={[styles.cardDesc, { color: theme.muted, marginTop: 4 }]}>{entry.description}</Text>
      ) : null}
      <Text style={[styles.footerDate, { color: theme.muted }]}>{formatFullDate(entry.date)}</Text>
    </View>
  );
};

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
  const theme = useFinhiteTheme();
  if (variant === 'flat') {
    return <View style={styles.flatRow}>{renderCard(entry)}</View>;
  }
  const dotColor = getTimelineDotColor(theme, entry.type);
  return (
    <View style={styles.row}>
      <View style={styles.gutter}>
        <View
          style={[
            styles.dot,
            { backgroundColor: dotColor, borderColor: theme.bg },
          ]}
        />
      </View>
      <View style={styles.cardWrap}>{renderCard(entry)}</View>
    </View>
  );
};

const MonthSection: React.FC<{ group: MonthGroup; variant: Variant }> = ({ group, variant }) => {
  const theme = useFinhiteTheme();
  return (
    <View>
      <View style={styles.monthRow}>
        <Text style={[styles.monthLabel, { color: theme.muted }]}>{group.label}</Text>
        <View style={[styles.monthRule, { backgroundColor: theme.line }]} />
      </View>
      {group.entries.map((entry) => (
        <TimelineRow key={entry.id} entry={entry} variant={variant} />
      ))}
    </View>
  );
};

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
  const theme = useFinhiteTheme();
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
          <ActivityIndicator color={theme.primary} style={{ paddingVertical: 12 }} />
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.spineWrap}>
        <LinearGradient
          colors={[theme.gold, theme.primary]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.spine}
          pointerEvents="none"
        />
        {groups.map((group) => (
          <MonthSection key={group.key} group={group} variant="spine" />
        ))}
      </View>
      {hasMore ? (
        <ActivityIndicator color={theme.primary} style={{ paddingVertical: 12 }} />
      ) : null}
    </View>
  );
}

const cardSurface = (theme: FinhitePalette) => ({
  backgroundColor: theme.surface,
  borderColor: theme.line,
});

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
    width: 3,
    borderRadius: 2,
  },

  // Month header row
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10,
    paddingLeft: GUTTER_WIDTH,
    paddingRight: 4,
  },
  monthLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginRight: 10,
  },
  monthRule: {
    flex: 1,
    height: 1,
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
    borderWidth: DOT_BORDER,
    marginLeft: SPINE_LEFT - DOT_SIZE / 2 + 1,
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
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    borderWidth: 1,
    ...SHADOW_CARD,
  },
  cardPadded: {
    padding: 14,
  },
  cardBody: {
    padding: 14,
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  hint: {
    fontSize: 11.5,
    lineHeight: 16,
  },
  footerDate: {
    fontSize: 12,
    marginTop: 8,
  },

  // Photo memory
  imageWrap: {
    width: '100%',
    height: 150,
    backgroundColor: '#334155',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  typePill: {
    position: 'absolute',
    top: 12,
    left: 12,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  typePillText: {
    fontSize: 11,
    fontWeight: '700',
  },

  // Chips
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    flexWrap: 'wrap',
  },
  spentChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  spentChipText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // Milestone pill
  pill: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
