import { Tabs } from 'expo-router';
import React from 'react';
import { HapticTab } from '@/components/haptic-tab';
import { Octicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  
  const inactiveIcon = colorScheme === 'dark' ? Colors.dark.tabIconDefault : Colors.light.tabIconDefault;
  const activeIcon = colorScheme === 'dark' ? Colors.dark.tabIconSelected : Colors.light.tabIconSelected;

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false, // Root layout now handles the sticky blurred header
        tabBarIconStyle: {
          top: 10
        },
        tabBarButton: HapticTab,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          marginLeft: 15,
          marginRight: 15,
          borderRadius: 15
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <Octicons
              size={28}
              name="home-fill"
              color={focused ? activeIcon : inactiveIcon}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(members)"
        options={{
          title: 'Members',
          tabBarIcon: ({ focused }) => (
            <FontAwesome
              size={28}
              name="users"
              color={focused ? activeIcon : inactiveIcon}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(goals)"
        options={{
          title: 'Goals',
          tabBarIcon: ({ focused }) => (
            <Octicons name="goal" size={28} color={focused ? activeIcon : inactiveIcon} />
          ),
        }}
      />
      <Tabs.Screen
        name="(memories)"
        options={{
          title: 'Memories',
          tabBarIcon: ({ focused }) => (
            <MaterialIcons name="photo-album" size={28} color={focused ? activeIcon : inactiveIcon} />
          ),
        }}
      />
      <Tabs.Screen
        name="(profile)"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <FontAwesome size={28} name="user-circle" color={focused ? activeIcon : inactiveIcon} />
          ),
        }}
      />
    </Tabs>
  );
}
