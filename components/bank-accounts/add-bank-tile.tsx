import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

type Props = { onPress?: () => void };

export function AddBankTile({ onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.tile}>
      <View style={styles.plusCircle}>
        <Plus size={22} color="#64748b" />
      </View>
      <Text style={styles.label}>Add new bank</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: '48%',
    paddingVertical: 30,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#cbd5e1',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  plusCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
  },
});
