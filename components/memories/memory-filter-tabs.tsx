import React from 'react';
import { ScrollView, Pressable, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/ui/text';
import { MEMORY_FILTER, type MemoryFilter } from '@/enums/memory';
import { FILTER_LABEL } from '@/constants/memory';

interface Props {
  members: { id: string; name: string }[];
  activeFilter: MemoryFilter;
  onChange: (filter: MemoryFilter) => void;
}

type Tab = { key: MemoryFilter; label: string; icon?: keyof typeof Ionicons.glyphMap };

export const MemoryFilterTabs: React.FC<Props> = ({ members, activeFilter, onChange }) => {
  const tabs: Tab[] = [
    { key: MEMORY_FILTER.ALL, label: FILTER_LABEL.ALL },
    ...members.map<Tab>((m) => ({ key: m.id, label: m.name })),
    { key: MEMORY_FILTER.GOAL_WINS, label: FILTER_LABEL.GOAL_WINS, icon: 'trophy-outline' },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {tabs.map((tab) => {
        const active = tab.key === activeFilter;
        return (
          <Pressable
            key={String(tab.key)}
            onPress={() => onChange(tab.key)}
            style={[styles.pill, active && styles.pillActive]}
          >
            {tab.icon ? (
              <Ionicons
                name={tab.icon}
                size={14}
                color={active ? '#fff' : '#334155'}
                style={{ marginRight: 6 }}
              />
            ) : null}
            <Text style={[styles.label, active && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  pillActive: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  label: { fontSize: 13, fontWeight: '600', color: '#334155' },
  labelActive: { color: '#fff' },
});
