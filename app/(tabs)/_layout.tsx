import { Tabs } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { BottomNavBar } from '@/components/home/bottom-nav-bar';
import { SelectInvestorDrawer } from '@/components/investment/select-investor-drawer';
import { useMembersStore } from '@/stores';

export default function TabLayout() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    useMembersStore.getState().getLocalMembersList();
  }, []);

  return (
    <>
      <Tabs
        screenOptions={{ headerShown: false }}
        tabBar={(props) => <BottomNavBar {...props} onAddPress={() => setDrawerOpen(true)} />}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="(members)" options={{ title: 'Members' }} />
        <Tabs.Screen name="(goals)" options={{ title: 'Goals' }} />
        <Tabs.Screen name="(memories)" options={{ title: 'Memories' }} />
        <Tabs.Screen name="(profile)" options={{ href: null, title: 'Profile' }} />
      </Tabs>
      <SelectInvestorDrawer isOpen={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
