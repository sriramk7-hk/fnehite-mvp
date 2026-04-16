import { Tabs } from 'expo-router';
import React, { useState } from 'react';
import { HapticTab } from '@/components/haptic-tab';
import { Octicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AddInvestmentTabButton } from '@/components/home/add-investment-tab-button';
import { SelectInvestorDrawer } from '@/components/investment/select-investor-drawer';
import { useMembersStore } from '@/stores';
import { useEffect } from 'react';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    useMembersStore.getState().getLocalMembersList();
  }, []);

  const inactiveIcon = colorScheme === 'dark' ? Colors.dark.tabIconDefault : Colors.light.tabIconDefault;
  const activeIcon = colorScheme === 'dark' ? Colors.dark.tabIconSelected : Colors.light.tabIconSelected;

  return (
    <>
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
          name="add"
          options={{
            title: 'Add Investment',
            tabBarButton: (props) => (
              <AddInvestmentTabButton {...props} onPress={() => setDrawerOpen(true)} />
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
            href: null,
            title: 'Profile',
            tabBarIcon: ({ focused }) => (
              <FontAwesome size={28} name="user-circle" color={focused ? activeIcon : inactiveIcon} />
            ),
          }}
        />
      </Tabs>
      <SelectInvestorDrawer isOpen={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
