import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type TimelineHeaderProps = {
  memberName: string;
  memoryCount: number;
};

export function TimelineHeader({ memberName, memoryCount }: TimelineHeaderProps) {
  const router = useRouter();
  const theme = useFinhiteTheme();

  const handleBack = () => router.back();
  const handleAdd = () => router.push('/(memories)/add-memory' as any);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.backBtn, { backgroundColor: theme.surface, borderColor: theme.line }]}
        onPress={handleBack}
        hitSlop={8}
      >
        <Ionicons name="chevron-back" size={18} color={theme.ink} />
      </TouchableOpacity>

      <View style={styles.titleBlock}>
        <Text style={[styles.title, { color: theme.ink }]}>Timeline</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]} numberOfLines={1}>
          {memberName || 'Investor'} · {memoryCount} {memoryCount === 1 ? 'memory' : 'memories'}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.addBtn, { backgroundColor: theme.primary }]}
        onPress={handleAdd}
        hitSlop={8}
      >
        <Ionicons name="add" size={22} color={theme.onPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    marginHorizontal: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 1,
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TimelineHeader;
