import { Tabs, router } from 'expo-router';
import React, { useEffect } from 'react';
import { Easing } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { BottomNavBar } from '@/components/home/bottom-nav-bar';
import { useMembersStore } from '@/stores';

export default function TabLayout() {
  const reduceMotion = useReducedMotion();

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
      screenOptions={{
        headerShown: false,
        animation: reduceMotion ? 'none' : 'fade',
        transitionSpec: {
          animation: 'timing',
          config: {
            duration: reduceMotion ? 0 : 260,
            easing: Easing.out(Easing.cubic),
          },
        },
        sceneStyleInterpolator: ({ current }) => ({
          sceneStyle: {
            opacity: current.progress.interpolate({
              inputRange: [-1, 0, 1],
              outputRange: [0, 1, 0],
              extrapolate: 'clamp',
            }),
            transform: [
              {
                // Enter from below regardless of the tab's position.
                translateY: current.progress.interpolate({
                  inputRange: [-1, 0, 1],
                  outputRange: [24, 0, 24],
                  extrapolate: 'clamp',
                }),
              },
            ],
          },
        }),
      }}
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
