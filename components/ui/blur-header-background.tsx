import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useScrollStore } from '@/stores/scroll-store';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

// Define a standard height - adjust this value to match your header
const HEADER_HEIGHT = 40;

export const BlurHeaderBackground = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { isScrolled } = useScrollStore();

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isScrolled ? 1 : 0, { duration: 300 }),
      // Subtle scale effect when appearing
      transform: [
        { scaleY: withTiming(isScrolled ? 1 : 0.1, { duration: 300 }) }
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.8)',
          borderBottomColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
        },
        animatedStyle
      ]}
    >
      <BlurView
        intensity={Platform.OS === 'ios' ? 85 : 95} // Android usually needs higher intensity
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
    height: HEADER_HEIGHT,
    borderBottomWidth: StyleSheet.hairlineWidth, // Creates a crisp "Retina" border
    // Shadow for depth (more visible in light mode)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // For Android depth
  },
});