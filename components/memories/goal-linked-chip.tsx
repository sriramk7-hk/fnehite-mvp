import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  goalName: string;
  variant?: 'default' | 'via';   // 'via' prefixes with "Via" (matches mockup on goal wins)
}

export const GoalLinkedChip: React.FC<Props> = ({ goalName, variant = 'default' }) => (
  <View style={styles.chip}>
    <Ionicons name="disc-outline" size={14} color="#0891b2" />
    <Text style={styles.text}>
      {variant === 'via' ? `Via ${goalName}` : goalName}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecfeff',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#a5f3fc',
    alignSelf: 'flex-start',
  },
  text: {
    marginLeft: 5,
    color: '#0e7490',
    fontSize: 12,
    fontWeight: '600',
  },
});
