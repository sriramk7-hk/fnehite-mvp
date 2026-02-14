import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, GestureResponderEvent } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { THEME_COLORS, THEME_COLORS_2 } from '@/constants/theme';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';

type RadioOption = {
  header: string;
  description?: string;
  value: string;
};

type Props = {
  list: RadioOption[];
  selectedValue?: string | null;
  onValueChange?: (value: string) => void;
  // optional styling
  style?: any;
  position?: 'left' | 'right';
  mode?: 'radio' | 'toggle';
};

export default function RadioList({ list = [], selectedValue, onValueChange, style, position = 'left', mode = 'radio' }: Props) {
  const [selected, setSelected] = useState<string | null>(selectedValue ?? null);

  useEffect(() => {
    // keep controlled prop in sync
    if (selectedValue !== undefined) setSelected(selectedValue ?? null);
  }, [selectedValue]);

  const accent = THEME_COLORS[500];
  const selectedBg = THEME_COLORS[50];

  const handlePress = (value: string) => (e?: GestureResponderEvent) => {
    setSelected(value);
    onValueChange && onValueChange(value);
  };

  return (
    <View style={[styles.container, style]}>
      {list.map((item) => {
        const isSelected = selected === item.value;
        const control = mode === 'radio' ? (
          <View style={[styles.radioOuter, isSelected ? { borderColor: accent } : undefined]}>
            {isSelected && <View style={[styles.radioInner, { backgroundColor: accent }]} />}
          </View>
        ) : (
          <View style={[styles.toggleOuter, isSelected ? { backgroundColor: accent } : { backgroundColor: '#e5e7eb' }]}>
            <View style={[styles.toggleInner, isSelected ? { marginLeft: 18, backgroundColor: '#fff' } : { marginLeft: 2, backgroundColor: '#fff' }]} />
          </View>
        );

        return (
          <TouchableOpacity
            key={item.value}
            activeOpacity={0.8}
            onPress={handlePress(item.value)}
            style={[styles.row, (mode === 'toggle') ? { backgroundColor: selectedBg } : isSelected ? { backgroundColor: selectedBg } : undefined]}
          >

            <HStack className="items-center" space="md" reversed={position === 'left' ? false : true}>
              {control}
              <View style={styles.texts}>
                <Text style={[styles.header]}>{item.header}</Text>
                {item.description ? (
                  <Text style={[styles.description]}>{item.description}</Text>
                ) : null}
              </View>
            </HStack>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    marginBottom: 8,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  toggleOuter: {
    width: 40,
    height: 22,
    borderRadius: 12,
    padding: 2,
    justifyContent: 'center',
  },
  toggleInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  texts: {
    flex: 1,
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    marginTop: 4,
    opacity: 0.85,
  },
});

export { RadioList, RadioOption };
