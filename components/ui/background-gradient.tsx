import React from 'react';
import { ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ACCENT_GRADIENT } from '@/constants/theme';

type BackgroundGradientProps = {
  style?: ViewStyle | ViewStyle[] | any;
  children?: React.ReactNode;
  start?: [number, number];
  end?: [number, number];
  colors?: string[];
};

export default function BackgroundGradient({
  style,
  children,
  start = [0.0, 0.0],
  end = [1.0, 1.0],
  colors,
}: BackgroundGradientProps) {
  const defaultGradient = (ACCENT_GRADIENT as any).colors ?? [ACCENT_GRADIENT.start, ACCENT_GRADIENT.end];
  const gradientColors = colors ?? defaultGradient;

  return (
    <LinearGradient
      colors={gradientColors as any}
      start={start}
      end={end}
      style={style}
    >
      {children}
    </LinearGradient>
  );
}
