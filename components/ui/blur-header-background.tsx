import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useScrollStore } from '@/stores/scroll-store';
import { useThemeMode } from '@/context/ThemeContext';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const BlurHeaderBackground = () => {
  const { resolved } = useThemeMode();
  const theme = useFinhiteTheme();
  const isDark = resolved === 'dark';
  const { isScrolled } = useScrollStore();
  const insets = useSafeAreaInsets();

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isScrolled ? 1 : 0, { duration: 150 }),
      transform: [{ scaleY: withTiming(isScrolled ? 1 : 0.5, { duration: 150 }) }],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          height: insets.top,
          backgroundColor: isDark ? 'rgba(21,18,38,0.8)' : 'rgba(250,246,239,0.8)',
          borderBottomColor: theme.line,
          shadowColor: theme.ink,
        },
        animatedStyle,
      ]}
    >
      <BlurView
        intensity={Platform.OS === 'ios' ? 85 : 95}
        tint={isDark ? 'dark' : 'extraLight'}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
