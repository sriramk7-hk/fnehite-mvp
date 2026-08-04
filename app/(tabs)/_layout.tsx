import { Tabs, router } from 'expo-router';
import React, { useEffect } from 'react';
import { BottomNavBar } from '@/components/home/bottom-nav-bar';
import { useMembersStore } from '@/stores';

export default function TabLayout() {
  useEffect(() => {
    (async () => {
      const list = await useMembersStore.getState().getLocalMembersList();
      const { currentMember, setCurrentMember } = useMembersStore.getState();
      if (!currentMember && list.length > 0) {
        setCurrentMember(list[0]);
      }
    })();
  }, []);

  const handleInvestPress = () => {
    router.push('/(investment)/select-fund');
  };

  const handleProfilePress = () => {
    const { currentMember, membersList } = useMembersStore.getState();
    const target = currentMember ?? membersList[0];
    if (target) {
      router.push(`/(members)/edit/${target.id}`);
    } else {
      router.push('/(members)/add');
    }
  };

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomNavBar
          {...props}
          onInvestPress={handleInvestPress}
          onProfilePress={handleProfilePress}
        />
      )}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="(goals)" options={{ title: 'Goals' }} />
      <Tabs.Screen name="(memories)" options={{ title: 'Memories' }} />
      <Tabs.Screen name="(members)" options={{ href: null, title: 'Members' }} />
    </Tabs>
  );
}
