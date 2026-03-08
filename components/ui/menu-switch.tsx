import React, { useRef, useEffect } from 'react';
import { Pressable, StyleSheet, View, Animated, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';

interface MenuSwitchProps {
  options: Array<{ name: string; value: string }>;
  selectedValue: string;
  onSelect: (id: string) => void;
}

const MenuSwitch: React.FC<MenuSwitchProps> = ({ options, selectedValue, onSelect }) => {
  // Enable LayoutAnimation for Android
  useEffect(() => {
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [selectedValue]);

  return (
    <HStack space="md" style={styles.menuSwitch}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          onPress={() => onSelect(option.value)}
          style={[styles.menuButton, selectedValue === option.value && styles.activeMenu]}
        >
          <Text style={selectedValue === option.value ? styles.activeMenuText : styles.menuText}>{option.name}</Text>
        </Pressable>
      ))}
    </HStack>
  );
};

export default MenuSwitch;

const styles = StyleSheet.create({
  menuSwitch: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    justifyContent: 'space-between',
  },
  menuButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeMenu: {
    backgroundColor: '#1e293b',
  },
  menuText: {
    color: '#64748b',
    fontSize: 15,
    fontWeight: '500',
  },
  activeMenuText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
