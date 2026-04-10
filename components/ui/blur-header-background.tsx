import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useScrollStore } from '@/stores/scroll-store';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const BlurHeaderBackground = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { isScrolled } = useScrollStore();
  const insets = useSafeAreaInsets();

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isScrolled ? 1 : 0, { duration: 150 }),
      transform: [
        { scaleY: withTiming(isScrolled ? 1 : 0.5, { duration: 150 }) }
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          height: insets.top, // Dynamic height replacing strict 40
          backgroundColor: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.8)',
          borderBottomColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
        },
        animatedStyle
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});