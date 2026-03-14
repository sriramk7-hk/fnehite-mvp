import React, { useMemo, useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import TransactionStatusList, { TransactionRow, TransactionStatus } from './transaction-status-list';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { ACCENT_COLORS } from '@/constants/theme';
import { PAYMENT_STATUS } from '@/constants/transaction';
import constants from '@/constants/constants';

type Props = {
  items?: TransactionRow[];
  onPress?: (item: TransactionRow) => void;
};

const TABS: { key: 'all' | TransactionStatus; label: string }[] = [
  { key: constants.ALL, label: 'All' },
  { key: PAYMENT_STATUS.SUCCESS, label: 'Completed' },
  { key: PAYMENT_STATUS.PROCESSING, label: 'Pending' },
  { key: PAYMENT_STATUS.FAILED, label: 'Failed' },
];

export default function TransactionStatusTabs({ items = [], onPress }: Props) {
  const [active, setActive] = useState<'all' | TransactionStatus>(constants.ALL);

  const counts = useMemo(() => {
    const c = { [PAYMENT_STATUS.SUCCESS]: 0, [PAYMENT_STATUS.FAILED]: 0, [PAYMENT_STATUS.PROCESSING]: 0 } as Record<string, number>;
    items.forEach((it) => {
      const s = it.status ?? PAYMENT_STATUS.PROCESSING;
      c[s] = (c[s] || 0) + 1;
    });
    return c;
  }, [items]);

  const filtered = useMemo(() => {
    if (active === constants.ALL) return items;
    return items.filter((it) => (it.status ?? PAYMENT_STATUS.PROCESSING) === active);
  }, [active, items]);

  return (
    <View>
      <HStack style={styles.tabRow} space="sm">
        {TABS.map((t) => (
          <Pressable key={t.key} onPress={() => setActive(t.key as any)} style={[styles.tab, active === t.key ? { backgroundColor: ACCENT_COLORS.finhite_blue + '14' } : undefined]}>
            <Text style={[styles.tabLabel, active === t.key ? { color: ACCENT_COLORS.finhite_blue } : undefined]}>{t.label}</Text>
            {t.key !== constants.ALL ? <Text style={styles.count}>{counts[t.key as string] || 0}</Text> : null}
          </Pressable>
        ))}
      </HStack>

      <TransactionStatusList items={filtered} onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabRow: {
    paddingVertical: 8,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F8FAFF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  count: {
    fontSize: 12,
    color: '#374151'
  }
});
