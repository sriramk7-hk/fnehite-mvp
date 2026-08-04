import React, { useEffect } from 'react';
import { Pressable, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

export interface TabBarItem {
  label: string;
  value: string;
  count?: number;
}

interface TabBarProps {
  tabs: TabBarItem[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

const TabBar: React.FC<TabBarProps> = ({ tabs, selectedValue, onSelect }) => {
  const theme = useFinhiteTheme();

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
    <HStack style={[styles.tabBar, { backgroundColor: theme.surface2 }]}>
      {tabs.map((tab) => {
        const isActive = selectedValue === tab.value;
        const label = tab.count !== undefined && tab.count > 0
          ? `${tab.label} (${tab.count})`
          : tab.label;

        return (
          <Pressable
            key={tab.value}
            onPress={() => onSelect(tab.value)}
            style={[
              styles.tab,
              isActive && {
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
                color: isActive ? theme.onPrimary : theme.muted,
                fontSize: 13,
                fontWeight: isActive ? 'bold' : '500',
              }}
            >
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
});
