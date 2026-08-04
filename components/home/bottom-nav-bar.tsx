import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import Animated, { LinearTransition, FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Octicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { PILL_ACTIVE_TEAL, PILL_DARK_TEAL, THEME_COLORS } from '@/constants/theme';

type TabIconName =
  | { lib: 'octicons'; name: React.ComponentProps<typeof Octicons>['name'] }
  | { lib: 'fontawesome'; name: React.ComponentProps<typeof FontAwesome>['name'] }
  | { lib: 'material'; name: React.ComponentProps<typeof MaterialIcons>['name'] };

const TAB_META: Record<string, { label: string; icon: TabIconName }> = {
  index: { label: 'Home', icon: { lib: 'octicons', name: 'home-fill' } },
  '(goals)': { label: 'Goals', icon: { lib: 'octicons', name: 'goal' } },
  '(memories)': { label: 'Memories', icon: { lib: 'material', name: 'photo-album' } },
};

const PROFILE_META = { label: 'Profile', icon: { lib: 'octicons', name: 'person' } as TabIconName };

const ICON_SIZE = 22;

function TabIcon({ icon, color }: { icon: TabIconName; color: string }) {
  if (icon.lib === 'octicons') return <Octicons name={icon.name} size={ICON_SIZE} color={color} />;
  if (icon.lib === 'fontawesome') return <FontAwesome name={icon.name} size={ICON_SIZE} color={color} />;
  return <MaterialIcons name={icon.name} size={ICON_SIZE} color={color} />;
}

interface BottomNavBarProps extends BottomTabBarProps {
  onInvestPress: () => void;
  onProfilePress: () => void;
}

export function BottomNavBar({ state, navigation, onInvestPress, onProfilePress }: BottomNavBarProps) {
  const insets = useSafeAreaInsets();

  const visibleRoutes = state.routes.filter((r) => TAB_META[r.name]);
  const homeRoute = visibleRoutes.find((r) => r.name === 'index');
  const goalsRoute = visibleRoutes.find((r) => r.name === '(goals)');
  const memoriesRoute = visibleRoutes.find((r) => r.name === '(memories)');

  const renderTab = (route: (typeof visibleRoutes)[number]) => {
    const meta = TAB_META[route.name];
    const routeIndex = state.routes.findIndex((r) => r.key === route.key);
    const isFocused = state.index === routeIndex;

    const onPress = () => {
      if (Platform.OS === 'ios') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name, route.params);
      }
    };

    return (
      <PlatformPressable
        key={route.key}
        onPress={onPress}
        android_ripple={{ color: 'transparent', borderless: true }}
        pressOpacity={0.85}
        style={styles.segmentPressable}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={meta.label}
      >
        <Animated.View
          layout={LinearTransition.duration(260)}
          style={[styles.segment, isFocused && styles.segmentActive]}
        >
          <TabIcon icon={meta.icon} color="#ffffff" />
          {isFocused && (
            <Animated.Text
              entering={FadeIn.duration(180)}
              exiting={FadeOut.duration(120)}
              style={styles.label}
              numberOfLines={1}
            >
              {meta.label}
            </Animated.Text>
          )}
        </Animated.View>
      </PlatformPressable>
    );
  };

  const renderProfileTab = () => (
    <PlatformPressable
      key="profile-synthetic"
      onPress={() => {
        if (Platform.OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onProfilePress();
      }}
      android_ripple={{ color: 'transparent', borderless: true }}
      pressOpacity={0.85}
      style={styles.segmentPressable}
      accessibilityRole="button"
      accessibilityLabel={PROFILE_META.label}
    >
      <Animated.View layout={LinearTransition.duration(260)} style={styles.segment}>
        <TabIcon icon={PROFILE_META.icon} color="#ffffff" />
      </Animated.View>
    </PlatformPressable>
  );

  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { paddingBottom: Math.max(insets.bottom, 12) }]}
    >
      <Animated.View layout={LinearTransition.duration(260)} style={styles.pill}>
        {homeRoute && renderTab(homeRoute)}
        {goalsRoute && renderTab(goalsRoute)}
        {memoriesRoute && renderTab(memoriesRoute)}
        {renderProfileTab()}
      </Animated.View>

      <PlatformPressable
        onPress={() => {
          if (Platform.OS === 'ios') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          onInvestPress();
        }}
        pressOpacity={0.85}
        style={styles.addButtonWrapper}
        accessibilityRole="button"
        accessibilityLabel="Add investment"
      >
        <View style={styles.addButton}>
          <FontAwesome name="rupee" size={26} color="#ffffff" />
        </View>
      </PlatformPressable>
    </View>
  );
}

const PILL_HEIGHT = 56;
const ADD_SIZE = 56;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pill: {
    flex: 1,
    height: PILL_HEIGHT,
    borderRadius: PILL_HEIGHT / 2,
    backgroundColor: PILL_DARK_TEAL,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    gap: 4,
  },
  segmentPressable: {
    flexGrow: 0,
    flexShrink: 1,
  },
  segment: {
    height: 44,
    minWidth: 44,
    borderRadius: 22,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  segmentActive: {
    backgroundColor: PILL_ACTIVE_TEAL,
    paddingHorizontal: 16,
  },
  label: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  addButtonWrapper: {
    width: ADD_SIZE,
    height: ADD_SIZE,
    borderRadius: ADD_SIZE / 2,
    shadowColor: THEME_COLORS[500],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 16,
    elevation: 14,
  },
  addButton: {
    width: ADD_SIZE,
    height: ADD_SIZE,
    borderRadius: ADD_SIZE / 2,
    backgroundColor: THEME_COLORS[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
