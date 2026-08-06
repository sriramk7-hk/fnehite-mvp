import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { Home, Target, Camera, User, type LucideIcon } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

import { FINHITE } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeContext';

const TAB_META: Record<string, { label: string; Icon: LucideIcon }> = {
  index:        { label: 'Home',     Icon: Home },
  '(goals)':    { label: 'Goals',    Icon: Target },
  '(memories)': { label: 'Memories', Icon: Camera },
};

const PROFILE_META = { label: 'Profile', Icon: User };
const ICON_SIZE = 23;
const ORB_SIZE = 54;

interface BottomNavBarProps extends BottomTabBarProps {
  onInvestPress: () => void;
  onProfilePress: () => void;
}

interface NavItemProps {
  label: string;
  Icon: LucideIcon;
  active: boolean;
  onPress: () => void;
  activeColor: string;
  mutedColor: string;
}

function NavItem({ label, Icon, active, onPress, activeColor, mutedColor }: NavItemProps) {
  const color = active ? activeColor : mutedColor;
  return (
    <PlatformPressable
      onPress={onPress}
      android_ripple={{ color: 'transparent', borderless: true }}
      pressOpacity={0.85}
      style={styles.item}
      accessibilityRole="button"
      accessibilityState={active ? { selected: true } : {}}
      accessibilityLabel={label}
    >
      <Icon size={ICON_SIZE} strokeWidth={2} color={color} />
      <Text style={[styles.itemLabel, { color }]} numberOfLines={1}>
        {label}
      </Text>
    </PlatformPressable>
  );
}

export function BottomNavBar({
  state,
  navigation,
  onInvestPress,
  onProfilePress,
}: BottomNavBarProps) {
  const insets = useSafeAreaInsets();
  const { resolved } = useThemeMode();
  const palette = FINHITE[resolved];

  const activeColor = resolved === 'dark' ? palette.primaryDeep : palette.primary;
  const mutedColor = palette.muted;

  const tabPress = (routeKey: string, routeName: string, routeParams: object | undefined, focused: boolean) => {
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    const event = navigation.emit({
      type: 'tabPress',
      target: routeKey,
      canPreventDefault: true,
    });
    if (!focused && !event.defaultPrevented) {
      navigation.navigate(routeName, routeParams);
    }
  };

  const renderRealTab = (name: keyof typeof TAB_META) => {
    const route = state.routes.find((r) => r.name === name);
    if (!route) return null;
    const meta = TAB_META[name];
    const routeIndex = state.routes.findIndex((r) => r.key === route.key);
    const focused = state.index === routeIndex;
    return (
      <NavItem
        key={route.key}
        label={meta.label}
        Icon={meta.Icon}
        active={focused}
        activeColor={activeColor}
        mutedColor={mutedColor}
        onPress={() => tabPress(route.key, route.name, route.params, focused)}
      />
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: Math.max(insets.bottom, 12) + 6,
          borderTopColor: palette.line,
          backgroundColor: palette.surface,
        },
      ]}
      pointerEvents="box-none"
    >
      {renderRealTab('index')}
      {renderRealTab('(goals)')}

      <PlatformPressable
        onPress={() => {
          if (Platform.OS === 'ios') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          onInvestPress();
        }}
        pressOpacity={0.9}
        style={styles.invest}
        accessibilityRole="button"
        accessibilityLabel="Invest"
      >
        <LinearGradient
          colors={['#40309B', '#5A46C6', '#7B62E8']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.orb,
            {
              borderColor: palette.bg,
              shadowColor: '#40309B',
            },
          ]}
        >
          <FontAwesome name="rupee" size={22} color="#FFFFFF" />
        </LinearGradient>
        <Text style={[styles.investLabel, { color: activeColor }]}>Invest</Text>
      </PlatformPressable>

      {renderRealTab('(memories)')}

      <NavItem
        label={PROFILE_META.label}
        Icon={PROFILE_META.Icon}
        active={false}
        activeColor={activeColor}
        mutedColor={mutedColor}
        onPress={() => {
          if (Platform.OS === 'ios') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          onProfilePress();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingTop: 6,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    overflow: 'visible',
  },
  item: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 6,
    gap: 3,
  },
  itemLabel: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  invest: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    marginTop: -26,
  },
  orb: {
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 10 },
    elevation: 14,
  },
  investLabel: {
    fontSize: 10.5,
    fontWeight: '700',
  },
});
