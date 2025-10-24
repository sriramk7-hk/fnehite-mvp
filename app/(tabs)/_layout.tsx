import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const tabBarBg = colorScheme === 'dark' ? '#18181b' : '#18181b';
  const activeBg = '#5f2afc'; // purple
  const inactiveIcon = colorScheme === 'dark' ? '#a1a1aa' : '#d4d4d8';
  const activeIcon = '#fff';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeIcon,
        tabBarInactiveTintColor: inactiveIcon,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 24,
          height: 64,
          borderRadius: 32,
          backgroundColor: tabBarBg,
          borderTopWidth: 0,
          elevation: 12,
          shadowColor: '#000',
          shadowOpacity: 0.18,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 4 },
          zIndex: 100,
        },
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
              style={focused ? {
                backgroundColor: activeBg,
                borderRadius: 999,
                padding: 10,
                marginBottom: 2,
              } : { marginBottom: 2 }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(members)"
        options={{
          title: 'Members',
          tabBarIcon: ({ focused }) => (
            <IconSymbol
              size={28}
              name="rectangle.3.group"
              color={focused ? activeIcon : inactiveIcon}
              style={focused ? {
                backgroundColor: activeBg,
                borderRadius: 999,
                padding: 10,
                marginBottom: 2,
              } : { marginBottom: 2 }}
            />
          ),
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
              style={focused ? {
                backgroundColor: activeBg,
                borderRadius: 999,
                padding: 10,
                marginBottom: 2,
              } : { marginBottom: 2 }}
            />
          ),
        }}
      />
    </Tabs>
  );
}
