import { Tabs } from 'expo-router';
import React from 'react';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AddMembersTabIcon } from '@/components/members/add-members-tab-icon';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const inactiveIcon = colorScheme === 'dark' ? Colors.dark.tabIconDefault : Colors.light.tabIconDefault;
  const activeIcon = colorScheme === 'dark' ? Colors.dark.tabIconSelected : Colors.light.tabIconSelected;

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarIconStyle: {
          top: 6
        },
        tabBarButton: HapticTab,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          marginLeft: 20,
          marginRight: 20,
          borderRadius: 15
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <IconSymbol
              size={28}
              name="house.fill"
              color={focused ? activeIcon : inactiveIcon}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(members)"
        options={{
          title: 'Members',
          tabBarButton: AddMembersTabIcon,
        }}
      />
      <Tabs.Screen
        name="(profile)"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <IconSymbol
              size={28}
              name="person.fill"
              color={focused ? activeIcon : inactiveIcon}
            />
          ),
        }}
      />
    </Tabs>
  );
}
