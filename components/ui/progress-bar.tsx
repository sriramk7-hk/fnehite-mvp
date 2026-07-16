import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface ProgressBarProps {
  percent: number; // 0-100
  width?: number | 'fluid';
  height?: number;
  backgroundColor?: string;
  fillColor?: string;
  style?: ViewStyle;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  width = 120,
  height = 7,
  backgroundColor = '#e0f2fe',
  fillColor = '#4ade80',
  style
}) => {
  const widthStyle: ViewStyle = width === 'fluid' ? { alignSelf: 'stretch' } : { width };
  return (
    <View style={[styles.bg, widthStyle, { height, backgroundColor }, style]}>
      <View style={[styles.fill, { width: `${Math.min(100, Math.max(0, percent))}%`, height, backgroundColor: fillColor }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  bg: {
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 5,
  },
});
