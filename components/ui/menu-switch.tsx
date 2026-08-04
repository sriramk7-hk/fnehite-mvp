import React, { useEffect } from 'react';
import { Pressable, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

interface MenuSwitchProps {
  options: Array<{ name: string; value: string }>;
  selectedValue: string;
  onSelect: (id: string) => void;
}

const MenuSwitch: React.FC<MenuSwitchProps> = ({ options, selectedValue, onSelect }) => {
  const theme = useFinhiteTheme();

  useEffect(() => {
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [selectedValue]);

  return (
    <HStack style={[styles.menuSwitch, { backgroundColor: theme.surface2 }]}>
      {options.map((option) => {
        const active = selectedValue === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            style={[
              styles.menuButton,
              active && {
                backgroundColor: theme.primary,
                shadowColor: theme.ink,
                shadowOpacity: 0.15,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 2 },
                elevation: 3,
              },
            ]}
          >
            <Text
              style={{
                color: active ? theme.onPrimary : theme.muted,
                fontSize: 14,
                fontWeight: active ? '700' : '500',
              }}
            >
              {option.name}
            </Text>
          </Pressable>
        );
      })}
    </HStack>
  );
};

export default MenuSwitch;

const styles = StyleSheet.create({
  menuSwitch: {
    flexDirection: 'row',
    borderRadius: 999,
    padding: 4,
  },
  menuButton: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 999,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});
