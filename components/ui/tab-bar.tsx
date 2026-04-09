import React, { useEffect } from 'react';
import { Pressable, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';

export interface TabBarItem {
  label: string;
  value: string;
  /** Optional count shown in parentheses next to label */
  count?: number;
}

interface TabBarProps {
  tabs: TabBarItem[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

const TabBar: React.FC<TabBarProps> = ({ tabs, selectedValue, onSelect }) => {
  // Enable LayoutAnimation for Android
  useEffect(() => {
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental &&
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [selectedValue]);

  return (
    <HStack style={styles.tabBar}>
      {tabs.map((tab) => {
        const isActive = selectedValue === tab.value;
        const label = tab.count !== undefined && tab.count > 0
          ? `${tab.label} (${tab.count})`
          : tab.label;

        return (
          <Pressable
            key={tab.value}
            onPress={() => onSelect(tab.value)}
            style={[styles.tab, isActive && styles.tabActive]}
          >
            <Text style={isActive ? styles.tabTextActive : styles.tabText}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </HStack>
  );
};

export default TabBar;

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: 'transparent',
  },
  tabActive: {
    backgroundColor: '#1e293b',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    color: '#64748b',
    fontSize: 13,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
