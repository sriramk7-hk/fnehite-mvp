import React, { useRef, useEffect } from 'react';
import { Pressable, StyleSheet, View, Animated, LayoutAnimation, Platform, UIManager, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';

interface ScrollButtonMenuProps {
  options: Array<{ name: string; value: string, inactive?: boolean }>;
  selectedValue: string;
  onSelect: (id: string) => void;
}

const ScrollButtonMenu: React.FC<ScrollButtonMenuProps> = ({ options, selectedValue, onSelect }) => {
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
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <HStack space="md">
            {options.map((option) => !option.inactive && (
                <Pressable
                key={option.value}
                onPress={() => onSelect(option.value)}
                style={[styles.menuButton, selectedValue === option.value && styles.activeMenu]}
                >
                <Text style={selectedValue === option.value ? styles.activeMenuText : styles.menuText}>{option.name}</Text>
                </Pressable>
            ))}
        </HStack>
    </ScrollView>
  );
};

export default ScrollButtonMenu;

const styles = StyleSheet.create({
  menuButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#ddd',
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
