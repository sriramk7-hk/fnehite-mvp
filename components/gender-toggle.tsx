import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { THEME_COLORS, THEME_COLORS_2 } from '@/constants/theme';
import constants from '@/constants/constants'
import { Text } from '@/components/ui/text'

export type Gender = typeof constants.MALE | typeof constants.FEMALE | "";

type Props = {
  value?: Gender;
  onChange?: (g: Gender) => void;
  size?: 'sm' | 'md';
  className?: string;
};

export default function GenderToggle({ value = "", onChange, size = 'md' }: Props) {
  const textColor = useThemeColor({}, 'text');
  const outlineColor = THEME_COLORS[500];
  const selectedBg = THEME_COLORS[50]; 

  const isSelected = (g: Gender) => value === g;

  const Item = ({ g, emoji, label }: { g: Gender; emoji: string; label: string }) => {
    const selected = isSelected(g);
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onChange && onChange(g)}
        style={[
          styles.item,
          size === 'sm' ? styles.itemSm : styles.itemMd,
          selected ? { borderColor: outlineColor, backgroundColor: selectedBg } : { backgroundColor: selectedBg, borderColor: 'transparent' },
        ]}
      >
        <Text style={[styles.emoji]}>{emoji}</Text>
        <Text className="mt-3 text-xl">{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.row}>
      <Item g={constants.MALE} emoji="👦" label="Male" />
      <Item g={constants.FEMALE} emoji="👧" label="Female" />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  itemSm: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  itemMd: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  emoji: {
    fontSize: 22,
  },
});

export { GenderToggle };
