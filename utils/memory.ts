import { MEMORY_FILTER, TIMELINE_ENTRY_TYPE, type MemberRole, type MemoryFilter } from '@/enums/memory';
import { MONTH_NAMES, ROLE_LABEL } from '@/constants/memory';
import type { TimelineEntry } from '@/api/memories';

export type MonthGroup = {
  key: string;         // '2026-07'
  label: string;       // 'JULY 2026'
  entries: TimelineEntry[];
};

const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

export const formatMonthLabel = (date: Date) =>
  `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;

export const groupByMonth = (entries: TimelineEntry[]): MonthGroup[] => {
  const map = new Map<string, MonthGroup>();
  for (const e of entries) {
    const d = new Date(e.date);
    const key = monthKey(d);
    let group = map.get(key);
    if (!group) {
      group = { key, label: formatMonthLabel(d), entries: [] };
      map.set(key, group);
    }
    group.entries.push(e);
  }
  // Newest month first; entries within each group are assumed pre-sorted by the caller.
  return Array.from(map.values()).sort((a, b) => (a.key < b.key ? 1 : -1));
};

export const filterTimeline = (entries: TimelineEntry[], filter: MemoryFilter): TimelineEntry[] => {
  if (filter === MEMORY_FILTER.ALL) return entries;
  if (filter === MEMORY_FILTER.GOAL_WINS) {
    return entries.filter(
      (e) =>
        e.type === TIMELINE_ENTRY_TYPE.GOAL_WON ||
        (e.type === TIMELINE_ENTRY_TYPE.MEMORY && !!e.goal),
    );
  }
  // Otherwise the filter is an investorId — keep entries authored by that member.
  return entries.filter((e) => {
    if (e.type === TIMELINE_ENTRY_TYPE.EVENT) return false;
    return e.investor?.id === filter;
  });
};

export const getRoleLabel = (role: MemberRole): string => ROLE_LABEL[role];

export const formatShortDate = (dateStr: string) => {
  const d = new Date(dateStr);
  const day = d.getDate();
  const month = d.toLocaleString('default', { month: 'short' }).toUpperCase();
  return `${day} ${month}`;
};

export const formatFullDate = (dateStr: string) => {
  const d = new Date(dateStr);
  const day = d.getDate();
  const month = d.toLocaleString('default', { month: 'short' });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
};

export const formatSpent = (amount: number) => `₹${amount.toLocaleString('en-IN')} spent`;
