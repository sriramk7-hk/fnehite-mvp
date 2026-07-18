import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { THEME_COLORS_2 } from '@/constants/theme';

type TimelineHeaderProps = {
  memberName: string;
  memoryCount: number;
};

export function TimelineHeader({ memberName, memoryCount }: TimelineHeaderProps) {
  const router = useRouter();

  const handleBack = () => router.back();
  const handleAdd = () => router.push('/(memories)/add-memory' as any);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={handleBack} hitSlop={8}>
        <Ionicons name="chevron-back" size={22} color="#374151" />
      </TouchableOpacity>

      <View style={styles.titleBlock}>
        <Text style={styles.title}>Timeline</Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {memberName || 'Investor'} · {memoryCount} {memoryCount === 1 ? 'memory' : 'memories'}
        </Text>
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={handleAdd} hitSlop={8}>
        <Ionicons name="add" size={24} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    minHeight: 64,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    marginHorizontal: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 1,
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: THEME_COLORS_2.a,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: THEME_COLORS_2.a,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
});

export default TimelineHeader;
